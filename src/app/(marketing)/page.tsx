import { homeMetadata } from "@/lib/seo/metadata";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { HeroSection } from "@/components/marketing/hero-section";
import { TrustLanesSection } from "@/components/marketing/trust-lanes-section";
import { DeliverablesSection } from "@/components/marketing/deliverables-section";
import { ServiceFlowSection } from "@/components/marketing/service-flow-section";
import { ServicesSection } from "@/components/marketing/services-section";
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

  Cut rather than restyled: `StrugglesSection` ("Most weeks start the same
  way") opened by describing the reader's problem back to them, which is a
  paragraph of throat-clearing before the page says anything about Fincera.
  `PricingPreviewSection` still exists at /pricing. `TrustSection`, the
  credentials strip, the platform rail and the client rail all collapsed into
  `TrustLanesSection` — four bands making one claim at four scroll depths.

  Client logos become a fourth lane in `trustLanes` the moment real,
  permissioned marks exist. Until then there is nothing to show, so there is
  no band claiming otherwise.

  Surface rhythm, top to bottom — no two adjacent bands share a ground:
    hero ambient (paper) · wash-deep · paper · ink-deep · paper · wash ·
    wash-deep · ink-deep · wash · paper · wash-deep · ink-deep
*/
export default function HomePage() {
  return (
    <>
      <FaqJsonLd />

      <HeroSection />

      {/* Credentials, platforms and the headline facts — one band, three lanes. */}
      <TrustLanesSection />

      {/* What you get, before how it is made. */}
      <DeliverablesSection />

      {/* The argument: one person does the work, a CPA checks it. */}
      <ServiceFlowSection />
      <ServicesSection />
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
