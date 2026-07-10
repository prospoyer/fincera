import { HeroSection } from "@/components/marketing/hero-section";
import { LogoMarquee } from "@/components/marketing/logo-marquee";
import { TrustSection } from "@/components/marketing/trust-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { EdgeSection } from "@/components/marketing/edge-section";
import { StrugglesSection } from "@/components/marketing/struggles-section";
import { CaseStudiesSection } from "@/components/marketing/case-studies-section";
import { WhyFinceraSection } from "@/components/marketing/why-fincera-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoMarquee />
      <TrustSection />
      <ServicesSection />
      <EdgeSection />
      <StrugglesSection />
      <CaseStudiesSection />
      <WhyFinceraSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
