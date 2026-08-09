import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { HeroListAside } from "@/components/marketing/hero-aside";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const metadata: Metadata = createPageMetadata({
  path: "/faq",
  title: "FAQ",
  description:
    "Answers about Fincera's remote bookkeeping, AP/AR, payroll, pricing, data security, and how quickly we can start. CPA-supervised accounting for businesses across the US.",
  openGraphTitle: "Frequently Asked Questions | Fincera",
});

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
      />
      <PageHero
        title="Questions before you hand off your books"
        description="Everything founders ask about qualifications, security, pricing, and getting started with Fincera Accounting."
        aside={
          <HeroListAside
            label="What these answer"
            meta={`${faqs.length} questions`}
            items={[
              "Who does the work, and who reviews it",
              "How your financial data is kept secure",
              "How a quote is scoped, and what is included",
              "What happens if your books need cleanup",
              "How quickly an engagement can start",
            ]}
          />
        }
      >
        <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
          <Link href="/book">
            Free books health check
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </Button>
      </PageHero>

      <FaqSection variant="page" />
      <CtaSection />
    </>
  );
}
