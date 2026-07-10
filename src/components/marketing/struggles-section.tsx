import { painPoints, solutions } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";

export function StrugglesSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <Reveal>
          <h2 className="display-lg max-w-4xl font-display">
            Technology-centric accounting for stress-free growth
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Expert-driven, tech-powered solutions that bring clarity, accuracy,
            and efficiency to your accounting.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h3 className="font-display text-2xl">
              Common financial struggles businesses face
            </h3>
            <ul className="mt-6 space-y-4">
              {painPoints.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-destructive/40 pl-4 text-base text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="font-display text-2xl">
              How Fincera simplifies your accounting
            </h3>
            <ul className="mt-6 space-y-4">
              {solutions.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-primary pl-4 text-base text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </SiteShell>
    </section>
  );
}
