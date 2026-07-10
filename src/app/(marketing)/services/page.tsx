import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { services } from "@/lib/site-config";
import { serviceIconMap } from "@/lib/service-icons";
import { PageIntro } from "@/components/marketing/page-intro";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Bookkeeping, AP/AR, payroll, tax preparation, business tax advisory, and fractional CFO services for growing businesses.",
  openGraph: {
    title: "Services",
    description:
      "Bookkeeping, AP/AR, payroll, tax preparation, business tax advisory, and fractional CFO services for growing businesses.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border section-pad pb-16 lg:pb-20">
        <SiteShell>
          <Reveal>
            <PageIntro label="Services" />
            <h1 className="display-xl mt-4 max-w-5xl font-display">
              Everything your back office needs in one partner
            </h1>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground lg:text-xl">
              From daily bookkeeping to tax compliance and board-ready CFO
              guidance, Fincera combines dedicated accountants with modern
              automation so you can scale without spreadsheet chaos.
            </p>
          </Reveal>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="divide-y divide-border border-y border-border">
            {services.map((service, index) => {
              const Icon = serviceIconMap[service.icon] ?? BookOpen;
              return (
                <Reveal key={service.slug} delay={index * 0.04}>
                  <article
                    id={service.slug}
                    className="scroll-mt-28 grid items-start gap-10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
                  >
                    <div className="lg:col-span-5">
                      <Icon className="h-8 w-8 text-primary" />
                      <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base font-medium text-accent">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="lg:col-span-7">
                      <p className="text-lg leading-relaxed text-muted-foreground lg:text-xl">
                        {service.description}
                      </p>
                      <Button
                        asChild
                        variant="link"
                        className="mt-6 h-auto px-0 text-base text-primary"
                      >
                        <Link href="/book">
                          Discuss {service.title.toLowerCase()}
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
