import { whyChoose } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";

export function WhyFinceraSection() {
  return (
    <section className="border-y border-border bg-primary/5 section-pad">
      <SiteShell>
        <Reveal>
          <h2 className="display-lg font-display">Why choose Fincera Accounting</h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Innovative approaches to business growth—with a dedicated partner,
            not a ticket queue.
          </p>
        </Reveal>

        <StaggerChildren className="mt-14 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {whyChoose.map((item) => (
            <StaggerItem key={item.title}>
              <article className="h-full border-t border-accent/30 pt-6">
                <p className="text-sm font-medium uppercase tracking-wide text-accent">
                  {item.subtitle}
                </p>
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
