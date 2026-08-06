import type { ReactNode } from "react";
import { CredentialsMarquee } from "@/components/marketing/credentials-marquee";
import { SiteShell } from "@/components/marketing/site-shell";

type PageHeroProps = {
  title: string;
  description: string;
  children?: ReactNode;
  /** Wider title measure for longer headlines. */
  wideTitle?: boolean;
  /** Show credential logo strip below intro (default on interior pages). */
  showCredentials?: boolean;
};

/**
 * Shared interior-page hero — keeps intro rhythm consistent across routes.
 */
export function PageHero({
  title,
  description,
  children,
  wideTitle = false,
  showCredentials = true,
}: PageHeroProps) {
  return (
    <>
      <section className="hero-ambient relative overflow-hidden border-b border-border pt-14 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <SiteShell>
          <div>
            <h1
              className={
                wideTitle
                  ? "display-xl max-w-5xl font-display"
                  : "display-xl max-w-4xl font-display"
              }
            >
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:max-w-3xl lg:text-xl">
              {description}
            </p>
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
        </SiteShell>
      </section>
      {showCredentials ? (
        <CredentialsMarquee variant="strip" className="border-t-0" />
      ) : null}
    </>
  );
}
