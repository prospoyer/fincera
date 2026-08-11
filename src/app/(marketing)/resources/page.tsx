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


export const metadata: Metadata = createPageMetadata({
  path: "/resources",
  title: "Resources",
  description:
    "Guides, FAQs, and verified Google reviews for Fincera Accounting clients across the US.",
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
    href: "/#faq",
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
        title="Clarity before you commit"
        description={`Verified client reviews and straight answers from ${siteConfig.legalName}. Long-form guides are on the roadmap.`}
      />

      <section className="section-pad">
        <SiteShell>
          <div className="divide-y divide-border border-y border-border">
            {resourceLinks.map((item) => (
              <div key={item.title}>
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
              </div>
            ))}
          </div>
        </SiteShell>
      </section>

      {/*
        Questions only, linked through to the answers.

        This band used to render four full question-and-answer pairs verbatim
        from `faqs` — the same copy the homepage renders and publishes as
        FAQPage JSON-LD. Two indexable URLs carrying identical answers is
        duplicate content, and it splits whichever one Google would otherwise
        rank. A resources index should point at the answers, not restate them.
      */}
      <section className="border-y border-border bg-card/20 section-pad">
        <SiteShell>
          <div className="max-w-3xl">
            <h2 className="display-lg font-display">Quick answers</h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              The questions founders ask before they hand over a login. Every
              answer is on the homepage.
            </p>
          </div>

          <ul role="list" className="mt-10 divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <li key={faq.question}>
                <Link
                  href={`/#faq`}
                  className="group flex items-start justify-between gap-6 py-5 transition-colors hover:text-foreground"
                >
                  <span className="font-display text-lg text-pretty sm:text-xl">
                    {faq.question}
                  </span>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
