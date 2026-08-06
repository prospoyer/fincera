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
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <FaqJsonLd />
      {/*
        Section order is also a surface rhythm: paper → deep ink → wash →
        paper → ink → paper → wash → paper → wash-deep → paper → wash → deep
        ink. No two adjacent bands share a background.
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
      <ProcessSection />
      <TrustSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
