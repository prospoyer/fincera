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
    <section className="border-b border-border pt-12 pb-12 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
      <SiteShell>
        <Reveal>
          <PageIntro label={label} />
          <h1
            className={
              wideTitle
                ? "display-xl mt-4 max-w-5xl font-display text-balance"
                : "display-xl mt-4 max-w-4xl font-display text-balance"
            }
          >
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:max-w-3xl lg:text-xl">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </Reveal>
      </SiteShell>
    </section>
  );
}
