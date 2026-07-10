import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { PageIntro } from "@/components/marketing/page-intro";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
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
      <section className="border-b border-border section-pad pb-12 lg:pb-16">
        <SiteShell>
          <Reveal>
            <PageIntro label="FAQ" />
            <h1 className="display-xl mt-4 max-w-4xl font-display">
              Questions before you hand off your books
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
              Everything founders ask about qualifications, security, pricing, and
              getting started with Fincera Accounting in New York.
            </p>
            <Button asChild className="mt-8 h-12 rounded-full lg:h-14" size="lg">
              <Link href="/book">
                Book a free CPA call
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </SiteShell>
      </section>

      <FaqSection />
      <CtaSection />
    </>
  );
}
