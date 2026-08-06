import { ArrowRight } from "lucide-react";
import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";

const { recognition } = storyBeats;

export function StrugglesSection() {
  return (
    <section className="surface-wash section-pad">
      <SiteShell>
        <div className="max-w-3xl">
          <h2 className="display-lg font-display">{recognition.title}</h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
            {recognition.body}
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-2 lg:gap-8">
          {/* Left column is intentionally unstyled — the point is that it is
              the state you are already living in, not a product feature. */}
          <div>
            <p className="eyebrow flex items-center gap-2 text-ink/70">
              Before
              <span className="h-px w-8 bg-ink/20" aria-hidden />
            </p>
            <StaggerChildren className="mt-8 space-y-8">
              {recognition.before.map((item) => (
                <StaggerItem key={item.title}>
                  <article className="max-w-md">
                    <h3 className="font-display text-lg text-ink/70 sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70 sm:text-base">
                      {item.body}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>

          <div>
            <p className="eyebrow flex items-center gap-2 text-primary">
              With Fincera
              <span className="h-px w-8 bg-primary/30" aria-hidden />
            </p>
            <StaggerChildren className="mt-8 space-y-4">
              {recognition.after.map((item) => (
                <StaggerItem key={item.title}>
                  <article className="tile card-lift p-5 sm:p-6">
                    <h3 className="flex items-start gap-3 font-display text-lg sm:text-xl">
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-accent"
                        strokeWidth={2.5}
                        aria-hidden
                      />
                      {item.title}
                    </h3>
                    <p className="mt-2 pl-7 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.body}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
