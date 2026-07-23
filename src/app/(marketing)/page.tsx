import { homeMetadata } from "@/lib/seo/metadata";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { HeroSection } from "@/components/marketing/hero-section";
import { TrustSection } from "@/components/marketing/trust-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { EdgeSection } from "@/components/marketing/edge-section";
import { StrugglesSection } from "@/components/marketing/struggles-section";
import { ProofSection } from "@/components/marketing/proof-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <FaqJsonLd />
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
