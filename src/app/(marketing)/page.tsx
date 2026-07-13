import type { Metadata } from "next";
import { HeroSection } from "@/components/marketing/hero-section";
import { TrustSection } from "@/components/marketing/trust-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { EdgeSection } from "@/components/marketing/edge-section";
import { StrugglesSection } from "@/components/marketing/struggles-section";
import { ProofSection } from "@/components/marketing/proof-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} | Dedicated Bookkeeping & CPA Oversight in New York`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} | Dedicated Bookkeeping & CPA Oversight`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StrugglesSection />
      <EdgeSection />
      <ServicesSection />
      <ProofSection />
      <ProcessSection />
      <TrustSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
