import { whyChoose } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

export function WhyFinceraSection() {
  return (
    <section className="border-y border-border bg-primary/5 section-pad">
      <SiteShell>
        <Reveal>
          <h2 className="display-lg max-w-3xl font-display text-balance">
            Why founders stay with Fincera
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Not another vendor portal. A standing relationship with someone who
            already knows last month&apos;s story when this month starts.
          </p>
        </Reveal>

        <StaggerChildren className="mt-14 grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
          {whyChoose.map((item) => (
            <StaggerItem key={item.title}>
              <article className="h-full border-t border-accent/30 pt-6">
                <p className="text-sm font-medium text-primary">{item.subtitle}</p>
                <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </SiteShell>
    </section>
  );
}
