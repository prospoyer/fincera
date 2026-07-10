import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, HelpCircle, Star } from "lucide-react";
import { faqs, siteConfig } from "@/lib/site-config";
import { GOOGLE_MAPS_REVIEWS_URL, googleReviewStats } from "@/lib/google-reviews";
import { CtaSection } from "@/components/marketing/cta-section";
import { PageIntro } from "@/components/marketing/page-intro";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides, FAQs, and verified Google reviews for Fincera Accounting clients in New York.",
  openGraph: {
    title: "Resources",
    description:
      "Guides, FAQs, and verified Google reviews for Fincera Accounting clients in New York.",
  },
};

const resourceLinks = [
  {
    title: "Google Reviews",
    description: `${googleReviewStats.rating}.0 stars from ${googleReviewStats.count} verified clients on Google Maps.`,
    href: "/reviews",
    external: false,
    icon: Star,
  },
  {
    title: "Frequently Asked Questions",
    description:
      "Qualifications, security, pricing, onboarding, and industry-specific accounting.",
    href: "/faq",
    external: false,
    icon: HelpCircle,
  },
  {
    title: "Service Overview",
    description:
      "Bookkeeping, AP, AR, payroll, and fractional CFO—tailored to your industry.",
    href: "/services",
    external: false,
    icon: BookOpen,
  },
  {
    title: "Google Business Profile",
    description: "Read and leave a review on our official Google Maps listing.",
    href: GOOGLE_MAPS_REVIEWS_URL,
    external: true,
    icon: Star,
  },
] as const;

export default function ResourcesPage() {
  return (
    <>
      <section className="border-b border-border section-pad pb-12 lg:pb-16">
        <SiteShell>
          <Reveal>
            <PageIntro label="Resources" />
            <h1 className="display-xl mt-4 max-w-4xl font-display">
              Financial clarity for growing businesses
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
              Start with verified client reviews and FAQs from {siteConfig.legalName}.
              Long-form insights are on the roadmap.
            </p>
          </Reveal>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-6 md:grid-cols-2">
            {resourceLinks.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <Link
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card/40 p-8 transition hover:border-primary/40"
                >
                  <item.icon className="h-6 w-6 text-primary" aria-hidden />
                  <h2 className="mt-4 font-display text-2xl transition group-hover:text-accent">
                    {item.title}
                  </h2>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent">
                    Open
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </SiteShell>
      </section>

      <section className="border-y border-border bg-card/20 section-pad">
        <SiteShell>
          <Reveal>
            <h2 className="display-lg font-display">Quick answers</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Top questions from founders evaluating remote bookkeeping.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {faqs.slice(0, 4).map((faq, index) => (
              <Reveal key={faq.question} delay={index * 0.04}>
                <article className="rounded-2xl border border-border bg-background/50 p-6">
                  <h3 className="font-display text-xl">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Button asChild className="mt-10 h-12 rounded-full" size="lg">
            <Link href="/faq">
              View all FAQs
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
