import { homeMetadata } from "@/lib/seo/metadata";
import { FaqJsonLd } from "@/components/seo/faq-json-ld";
import { HeroSection } from "@/components/marketing/hero-section";
import { TrustLanesSection } from "@/components/marketing/trust-lanes-section";
import { ServiceFlowSection } from "@/components/marketing/service-flow-section";
import { StandardSection } from "@/components/marketing/standard-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { FounderQuestionsSection } from "@/components/marketing/founder-questions-section";
import { ToolsSection } from "@/components/marketing/tools-section";
import { ProofSection } from "@/components/marketing/proof-section";
import { PricingScopeSection } from "@/components/marketing/pricing-scope-section";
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

      {/*
        The navy sheet: hero, logo rails and the flow diagram share one
        gradient and one ruling, so the three read as a single field rather
        than as three bands whose grounds meet at a seam.
      */}
      <div className="navy-stack">
        <HeroSection />

        {/* Credentials and platforms — one band, three lanes, marks only. */}
        <TrustLanesSection />

      {/*
        The argument, and the service menu, in one band. They used to be two:
        the flow diagram's picker and a separate list, naming the same seven
        services a screen apart.

        It runs on the same navy ground as the hero and the rails above it, so
        the three read as one continuous sheet — the 44px ruling is fixed to
        the viewport in all three, which is what keeps the lines in phase
        across each join rather than restarting at every section.
      */}
        <ServiceFlowSection />
      </div>

      {/*
        The review standard. It follows the diagram now: the diagram shows what
        moves, this states the standard the moving is held to, and putting the
        claim after the demonstration means the reader has already seen the
        thing being claimed about.
      */}
      <StandardSection />

      {/* How it starts, then what a founder should be able to ask of it. */}
      <ProcessSection />
      <FounderQuestionsSection />

      {/* Try it, then read what other people found. */}
      <ToolsSection />
      <ProofSection />

      {/*
        What it covers and what moves the number, immediately before the
        objection band — the reader has just seen the proof and the next thing
        they want is the cost, so answering it here stops the FAQ being where
        that question gets discovered.
      */}
      <PricingScopeSection />

      <FaqSection />
      <CtaSection />
    </>
  );
}
