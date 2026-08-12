import { homeMetadata } from "@/lib/seo/metadata";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { HeroSection } from "@/components/marketing/hero-section";
import { ClientLogos } from "@/components/marketing/client-logos";
import { ServiceFlowSection } from "@/components/marketing/service-flow-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { StackMarquee } from "@/components/marketing/stack-marquee";
import { StandardSection } from "@/components/marketing/standard-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { FounderQuestionsSection } from "@/components/marketing/founder-questions-section";
import { ToolsSection } from "@/components/marketing/tools-section";
import { ProofSection } from "@/components/marketing/proof-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata = homeMetadata;

/*
  The page in one line: who we are, what we do, who does it, how it starts,
  what you get, what others say, what it costs to find out.

  Two sections were cut rather than restyled. `StrugglesSection` ("Most weeks
  start the same way") opened by describing the reader's problem back to them,
  which is a paragraph of throat-clearing before the page says anything about
  Fincera. `PricingPreviewSection` and `TrustSection` both still exist at
  /pricing and /about; carrying them here as well made the homepage the whole
  site, and the brief was explicit that it should not be content-heavy.

  Surface rhythm, top to bottom — no two adjacent bands share a ground:
    hero ambient (paper) · stat (ink-deep) · credentials (paper)
    wash · ink-deep · paper · wash-deep · paper · wash · ink-deep · wash ·
    paper · wash-deep · ink-deep
*/
export default function HomePage() {
  return (
    <>
      <FaqJsonLd />

      <HeroSection />
      <ClientLogos />

      {/* The argument: one person does the work, a CPA checks it. */}
      <ServiceFlowSection />
      <ServicesSection />
      <StackMarquee />
      <StandardSection />

      {/* How it starts, then what a founder should be able to ask of it. */}
      <ProcessSection />
      <FounderQuestionsSection />

      {/* Try it, then read what other people found. */}
      <ToolsSection />
      <ProofSection />

      <FaqSection />
      <CtaSection />
    </>
  );
}
