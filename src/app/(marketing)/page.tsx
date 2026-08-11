import { homeMetadata } from "@/lib/seo/metadata";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { HeroSection } from "@/components/marketing/hero-section";
import { FounderQuestionsSection } from "@/components/marketing/founder-questions-section";
import { FounderSection } from "@/components/marketing/founder-section";
import { TrustSection } from "@/components/marketing/trust-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { StackMarquee } from "@/components/marketing/stack-marquee";
import { EdgeSection } from "@/components/marketing/edge-section";
import { StrugglesSection } from "@/components/marketing/struggles-section";
import { PricingPreviewSection } from "@/components/marketing/pricing-preview-section";
import { ProofSection } from "@/components/marketing/proof-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { ToolsSection } from "@/components/marketing/tools-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <FaqJsonLd />
      {/*
        Section order is also a surface rhythm: no two adjacent bands share a
        background. Verified against the rendered page rather than kept in
        sync by hand, because this comment drifted once already.
      */}
      <HeroSection />
      <FounderQuestionsSection />
      <StrugglesSection />
      <EdgeSection />
      <FounderSection />
      <ServicesSection />
      <StackMarquee />
      <ProofSection />
      <PricingPreviewSection />
      <ToolsSection />
      <ProcessSection />
      <TrustSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
