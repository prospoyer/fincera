import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, HelpCircle, Star } from "lucide-react";
import { faqs, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { GOOGLE_MAPS_REVIEWS_URL, googleReviewStats } from "@/lib/google-reviews";
import { CtaSection } from "@/components/marketing/cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/resources",
  title: "Resources",
  description:
    "Guides, FAQs, and verified Google reviews for Fincera Accounting clients in New York.",
});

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
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ]}
      />
      <PageHero
        label="Resources"
        title="Clarity before you commit"
        description={`Verified client reviews and straight answers from ${siteConfig.legalName}. Long-form guides are on the roadmap.`}
      />

      <section className="section-pad">
        <SiteShell>
          <div className="divide-y divide-border border-y border-border">
            {resourceLinks.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <Link
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group grid gap-4 py-8 transition sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8 sm:py-10"
                >
                  <item.icon
                    className="h-6 w-6 text-primary"
                    aria-hidden
                  />
                  <div>
                    <h2 className="font-display text-2xl transition group-hover:text-primary lg:text-3xl">
                      {item.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary sm:justify-self-end">
                    Open
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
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
            <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Top questions from founders evaluating remote bookkeeping.
            </p>
          </Reveal>

          <div className="mt-10 divide-y divide-border border-y border-border">
            {faqs.slice(0, 4).map((faq, index) => (
              <Reveal key={faq.question} delay={index * 0.04}>
                <article className="grid gap-3 py-8 lg:grid-cols-12 lg:gap-10">
                  <h3 className="font-display text-xl lg:col-span-5 lg:text-2xl">
                    {faq.question}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground lg:col-span-7 lg:text-lg">
                    {faq.answer}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Button
            asChild
            className="mt-10 h-12 w-full rounded-full sm:w-auto"
            size="lg"
          >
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
