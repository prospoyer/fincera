import type { ReactNode } from "react";
import { PageIntro } from "@/components/marketing/page-intro";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";

type PageHeroProps = {
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
  /** Wider title measure for longer headlines. */
  wideTitle?: boolean;
};

/**
 * Shared interior-page hero — keeps intro rhythm consistent across routes.
 */
export function PageHero({
  label,
  title,
  description,
  children,
  wideTitle = false,
}: PageHeroProps) {
  return (
    <section className="border-b border-border pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
      <SiteShell>
        <Reveal>
          <PageIntro label={label} />
          <h1
            className={
              wideTitle
                ? "display-xl mt-3 max-w-5xl font-display text-balance sm:mt-4"
                : "display-xl mt-3 max-w-4xl font-display text-balance sm:mt-4"
            }
          >
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg lg:max-w-3xl lg:text-xl">
            {description}
          </p>
          {children ? <div className="mt-6 sm:mt-8">{children}</div> : null}
        </Reveal>
      </SiteShell>
    </section>
  );
}
