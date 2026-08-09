import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { RevealMask, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

const { founderQuestions } = storyBeats;

export function FounderQuestionsSection() {
  return (
    <section className="surface-ink-deep grain relative overflow-hidden section-pad scroll-mt-24">
      <SiteShell className="relative z-2">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <RevealMask>
              <h2 className="display-lg font-display text-primary-foreground">
                {founderQuestions.title}
              </h2>
            </RevealMask>
            <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-primary-foreground/70 lg:text-lg">
              {founderQuestions.reassurance}
            </p>
          </div>

          <StaggerChildren className="lg:col-span-7">
            {founderQuestions.questions.map((item, index) => (
              <StaggerItem key={item.q}>
                <div
                  className={
                    index === 0
                      ? "py-7 sm:py-8"
                      : "rule-ink py-7 sm:py-8"
                  }
                >
                  <div className="min-w-0">
                    <p className="font-display text-lg leading-snug text-balance text-primary-foreground sm:text-xl lg:text-2xl">
                      {item.q}
                    </p>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/65 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </SiteShell>
    </section>
  );
}
