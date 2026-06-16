import { HeroSection } from "@/components/marketing/hero-section";
import { LogoMarquee } from "@/components/marketing/logo-marquee";
import { ServicesSection } from "@/components/marketing/services-section";
import { EdgeSection } from "@/components/marketing/edge-section";
import { StatsBand } from "@/components/marketing/process-section";
import { CaseStudiesSection } from "@/components/marketing/case-studies-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { CtaSection } from "@/components/marketing/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoMarquee />
      <ServicesSection />
      <EdgeSection />
      <StatsBand />
      <CaseStudiesSection />
      <ProcessSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
