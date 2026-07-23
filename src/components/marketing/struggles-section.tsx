import { storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

const { recognition } = storyBeats;

export function StrugglesSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <Reveal>
          <h2 className="display-lg max-w-3xl font-display text-balance">
            {recognition.title}
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
            {recognition.body}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Before a partner owns the books
            </p>
            <StaggerChildren className="mt-6 space-y-7 sm:mt-8 sm:space-y-8">
              {recognition.before.map((item) => (
                <StaggerItem key={item.title}>
                  <article>
                    <h3 className="font-display text-xl text-foreground lg:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-prose text-base leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-8 lg:p-10">
            <p className="text-sm font-medium text-primary">
              After Fincera is in the loop
            </p>
            <StaggerChildren className="mt-6 space-y-7 sm:mt-8 sm:space-y-8">
              {recognition.after.map((item) => (
                <StaggerItem key={item.title}>
                  <article>
                    <h3 className="font-display text-xl text-foreground lg:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-prose text-base leading-relaxed text-muted-foreground">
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
