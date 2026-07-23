import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo/metadata";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const metadata: Metadata = createPageMetadata({
  path: "/faq",
  title: "FAQ",
  description:
    "Answers about Fincera's remote bookkeeping, AP/AR, payroll, pricing, data security, and how quickly we can start—CPA-supervised accounting in New York.",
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
        label="FAQ"
        title="Questions before you hand off your books"
        description="Everything founders ask about qualifications, security, pricing, and getting started with Fincera Accounting in New York."
      >
        <Button
          asChild
          className="h-12 w-full rounded-full sm:w-auto lg:h-14"
          size="lg"
        >
          <Link href="/book">
            Book a free CPA call
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </PageHero>

      <FaqSection variant="page" />
      <CtaSection />
    </>
  );
}
