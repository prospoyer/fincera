import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, Shield, Star, Users } from "lucide-react";
import { founder, industries, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { PersonJsonLd } from "@/components/seo/person-json-ld";
import { GOOGLE_MAPS_REVIEWS_URL, googleReviewStats } from "@/lib/google-reviews";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/about",
  title: "About",
  description:
    "Meet Hamza K., CPA and former Ernst & Young accountant, and the Fincera team behind dedicated bookkeeping for New York and U.S. growth businesses.",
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
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <PageHero
        label="About Fincera"
        title="A New York firm built for founders who outgrew DIY books"
        description="Fincera exists so operators stop reconciling on weekends. You get a named accountant, CPA oversight, and books you can take to a bank, board, or buyer without a scramble."
      />

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Avatar name={founder.name} size="xl" />
              <h2 className="display-lg mt-8 font-display">Meet our founder</h2>
              <p className="mt-2 font-display text-2xl text-primary">
                {founder.name}
              </p>
              <p className="mt-2 text-base font-medium text-primary">
                {founder.role}
              </p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                {founder.credentials}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 fill-accent text-accent"
                    aria-hidden
                  />
                ))}
                <span className="text-sm text-muted-foreground">
                  {googleReviewStats.rating}.0 · {googleReviewStats.count} Google
                  reviews
                </span>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.06}>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
                {founder.bio}
              </p>
              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-foreground">
                  Specializations
                </p>
                <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
                  {founder.specializations.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border px-3 py-1.5 text-sm sm:px-4 sm:py-2"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Button
                  asChild
                  className="h-12 w-full rounded-full sm:w-auto lg:h-14"
                  size="lg"
                >
                  <Link href="/book">
                    Book a free call
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 w-full rounded-full sm:w-auto lg:h-14"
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
            </Reveal>
          </div>
        </SiteShell>
      </section>

      <section className="border-y border-border bg-card/25 section-pad">
        <SiteShell>
          <Reveal>
            <blockquote className="max-w-4xl border-l-2 border-accent pl-4 sm:pl-6 lg:pl-10">
              <p className="font-display text-xl leading-snug text-balance sm:text-2xl lg:text-4xl xl:text-5xl">
                &ldquo;Hamza turns complexity into clarity.&rdquo;
              </p>
              <footer className="mt-6 text-sm text-muted-foreground sm:mt-8 sm:text-base">
                How clients describe the work after the first clean close
              </footer>
            </blockquote>
          </Reveal>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <Reveal>
            <h2 className="display-lg font-display">Your dedicated accounting team</h2>
            <p className="mt-6 max-w-3xl text-base text-muted-foreground sm:text-lg lg:text-xl">
              Behind every engagement is a team of QuickBooks ProAdvisors and
              industry specialists supervised by {founder.name}, {founder.role}.
              When you call {siteConfig.phone}, you reach people who already know
              your chart of accounts—not a ticket queue.
            </p>
          </Reveal>

          <div className="mt-14 space-y-0 divide-y divide-border border-y border-border">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.06}>
                <article className="grid gap-4 py-10 sm:grid-cols-[3rem_1fr] sm:gap-8 lg:grid-cols-[4rem_minmax(0,14rem)_1fr] lg:items-start lg:gap-12 lg:py-12">
                  <value.icon className="h-7 w-7 text-primary" aria-hidden />
                  <h3 className="font-display text-2xl lg:text-3xl">
                    {value.title}
                  </h3>
                  <p className="max-w-prose text-base leading-relaxed text-muted-foreground sm:col-span-2 lg:col-span-1 lg:text-lg">
                    {value.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <Reveal>
            <h2 className="display-lg font-display">
              Specialized for how you operate
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-2 sm:mt-12 sm:gap-3 lg:gap-4">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-border px-4 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-base lg:px-6 lg:py-3"
              >
                {industry}
              </span>
            ))}
          </div>
          <Button
            asChild
            className="mt-10 h-12 w-full rounded-full sm:mt-12 sm:w-auto lg:h-14"
            size="lg"
          >
            <Link href="/book">
              Meet your accountant
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
