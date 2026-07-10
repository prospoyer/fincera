import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { founder, industries, siteConfig } from "@/lib/site-config";
import { GOOGLE_MAPS_REVIEWS_URL, googleReviewStats } from "@/lib/google-reviews";
import { PageIntro } from "@/components/marketing/page-intro";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Award, Shield, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Fincera Accounting combines Big-4-trained expertise with dedicated accountants and modern technology for NYC businesses and beyond.",
  openGraph: {
    title: "About",
    description:
      "Fincera Accounting combines Big-4-trained expertise with dedicated accountants and modern technology for NYC businesses and beyond.",
  },
};

const values = [
  {
    icon: Award,
    title: "Big-4 rigor",
    body: "CPA-supervised workflows rooted in Ernst & Young discipline—applied with the agility of a dedicated partner.",
  },
  {
    icon: Shield,
    title: "Security first",
    body: "256-bit encryption, MFA, and strict access controls protect your financial data at every step.",
  },
  {
    icon: Sparkles,
    title: "Built to scale",
    body: "Systems and staffing that grow with you—from first hire to multi-entity complexity.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border section-pad pb-16 lg:pb-20">
        <SiteShell>
          <Reveal>
            <PageIntro label="About Fincera" />
            <h1 className="display-xl mt-4 max-w-5xl font-display">
              Accounting that feels like your team—not a vendor
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
              Based in New York, we serve growth-minded businesses who need more
              than data entry. You get a named accountant, proactive
              communication, and books you can stake your reputation on.
            </p>
          </Reveal>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Avatar name={founder.name} size="xl" />
              <h2 className="display-lg mt-8 font-display">Meet our founder</h2>
              <p className="mt-2 font-display text-2xl text-primary">
                {founder.name}
              </p>
              <p className="mt-2 text-base text-accent">{founder.role}</p>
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
              <p className="text-lg leading-relaxed text-muted-foreground lg:text-xl">
                {founder.bio}
              </p>
              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-foreground">
                  Specializations
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {founder.specializations.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border px-4 py-2 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <blockquote className="mt-10 border-l-2 border-accent pl-6 font-display text-2xl leading-snug text-foreground/90">
                &ldquo;Hamza turns complexity into clarity.&rdquo;
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild className="h-12 rounded-full" size="lg">
                  <Link href="/book">
                    Book a free call
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-12 rounded-full">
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

      <section className="border-y border-border bg-card/20 section-pad">
        <SiteShell>
          <Reveal>
            <h2 className="display-lg font-display">Your dedicated accounting team</h2>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground lg:text-xl">
              Behind every engagement is a team of QuickBooks ProAdvisors and
              industry specialists supervised by {founder.name}, {founder.role}.
              When you call {siteConfig.phone}, you reach people who already know
              your chart of accounts—not a ticket queue.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-16">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <article className="border-t border-primary/30 pt-8">
                  <value.icon className="h-7 w-7 text-primary" />
                  <h3 className="mt-5 font-display text-3xl">{value.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-lg">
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
          <div className="mt-12 flex flex-wrap gap-4">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-border px-6 py-3 text-base"
              >
                {industry}
              </span>
            ))}
          </div>
          <Button asChild className="mt-12 h-12 rounded-full lg:h-14" size="lg">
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
