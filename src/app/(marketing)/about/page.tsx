import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, Shield, Star, Users } from "lucide-react";
import { founder, industries, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { PersonJsonLd } from "@/components/seo/person-json-ld";
import { ReviewsJsonLd } from "@/components/seo/reviews-json-ld";
import { GOOGLE_MAPS_REVIEWS_URL, googleReviewStats } from "@/lib/google-reviews";
import { HeroListAside } from "@/components/marketing/hero-aside";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { ReviewsWall } from "@/components/marketing/reviews-wall";
import { SiteShell } from "@/components/marketing/site-shell";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/about",
  title: "About",
  description:
    "Meet Hamza K., CPA and former Ernst & Young accountant, and the Fincera team behind dedicated bookkeeping for growth businesses across the US.",
  openGraphTitle: "About Fincera Accounting",
});

const values = [
  {
    icon: Award,
    title: "Big-4 rigor",
    body: "CPA-supervised workflows shaped by Ernst & Young discipline—delivered with the speed of a boutique partner.",
  },
  {
    icon: Shield,
    title: "Security first",
    body: "256-bit encryption, MFA, and limited access so only people on your engagement see your data.",
  },
  {
    icon: Users,
    title: "Built to scale",
    body: "Systems and staffing that grow with you—from first hire to multi-entity complexity.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PersonJsonLd />
      <ReviewsJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <PageHero
        title="A New York firm serving founders across the US"
        description="Fincera exists so operators stop reconciling on weekends. You get a dedicated accountant, CPA oversight, and books you can take to a bank, board, or buyer without a scramble."
        aside={
          <HeroListAside
            label="Industries we know"
            meta={`${founder.specializations.length} specialisms`}
            items={founder.specializations}
            footnote={`Led by ${founder.name}, ${founder.role}. ${founder.credentials}.`}
          />
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
            <Link href="/book">
              Free books health check
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="quiet" size="cta-lg" className="w-full sm:w-auto">
            <Link href="#reviews">Read client reviews</Link>
          </Button>
        </div>
      </PageHero>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="tile p-6 sm:p-8">
                <Avatar name={founder.name} size="lg" />
                <p className="mt-6 font-display text-2xl">{founder.name}</p>
                <p className="mt-2 text-base font-medium text-primary">
                  {founder.role}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {founder.credentials}
                </p>
                <div className="rule mt-6 flex flex-wrap items-center gap-2 pt-5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-accent text-accent"
                      aria-hidden
                    />
                  ))}
                  <span className="font-mono-stat text-xs text-muted-foreground">
                    {googleReviewStats.rating}.0 · {googleReviewStats.count}{" "}
                    Google reviews
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="display-lg font-display">
                A decade of Big-4 discipline, pointed at smaller books.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {founder.bio}
              </p>
              <div className="rule mt-10 pt-8">
                <p className="eyebrow text-muted-foreground">Specializations</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {founder.specializations.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  asChild
                  variant="gold"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link href="/book">
                    Free books health check
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="quiet"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link
                    href={GOOGLE_MAPS_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read Google reviews
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </SiteShell>
      </section>

      <section className="surface-ink grain relative overflow-hidden section-pad-sm">
        <SiteShell className="relative z-2">
          <div>
            <blockquote className="max-w-4xl">
              <p className="display-lg font-display text-primary-foreground">
                &ldquo;Hamza turns complexity into clarity.&rdquo;
              </p>
              <footer className="font-mono-stat mt-8 text-xs text-primary-foreground/60">
                How clients describe the work after the first clean close
              </footer>
            </blockquote>
          </div>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="max-w-3xl">
            <h2 className="display-lg font-display">
              Your dedicated accounting team
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Behind every engagement is a group of QuickBooks ProAdvisors and
              industry specialists supervised by {founder.name}, {founder.role}.
              When you call {siteConfig.phone}, you reach people who already know
              your chart of accounts — not a ticket queue.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="h-full">
                <article className="tile card-lift flex h-full flex-col p-6 sm:p-8">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/8 text-primary"
                    aria-hidden
                  >
                    <value.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-xl sm:text-2xl">
                    {value.title}
                  </h3>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                    {value.body}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </SiteShell>
      </section>

      <section className="surface-wash section-pad">
        <SiteShell>
          <div className="max-w-3xl">
            <h2 className="display-lg font-display">
              Specialized for how you operate
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              Charts of accounts and close workflows matched to how these
              businesses actually earn and spend.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2 sm:mt-12 sm:gap-3">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-sm text-ink/80 sm:px-5 sm:py-2.5 sm:text-base"
              >
                {industry}
              </span>
            ))}
          </div>
          <Button
            asChild
            variant="gold"
            size="cta-lg"
            className="mt-12 w-full sm:w-auto"
          >
            <Link href="/book">
              Free books health check
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Button>
        </SiteShell>
      </section>

      <ReviewsWall />

      <CtaSection />
    </>
  );
}
