import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Fincera Accounting's remote bookkeeping, AP/AR, payroll, and fractional CFO services for New York businesses.",
  openGraph: {
    title: "FAQ",
    description:
      "Answers about Fincera Accounting's remote bookkeeping, AP/AR, payroll, and fractional CFO services for New York businesses.",
  },
};

export default function FaqPage() {
  return (
    <>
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
