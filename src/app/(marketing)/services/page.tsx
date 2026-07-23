import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { services } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { ServicesJsonLd } from "@/components/seo/services-json-ld";
import { serviceIconMap } from "@/lib/service-icons";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/services",
  title: "Accounting Services",
  description:
    "Bookkeeping, accounts payable, accounts receivable, payroll, and fractional CFO from a dedicated New York team. QuickBooks ProAdvisor bookkeepers with CPA oversight.",
  openGraphTitle: "Bookkeeping & CFO Services | Fincera",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <PageHero
        label="Services"
        title="The back office, told as one continuous story"
        description="Start with clean books. Add payables, receivables, payroll, or fractional CFO when growth demands it—without changing who knows your chart of accounts."
      />

      <section className="section-pad">
        <SiteShell>
          <div className="divide-y divide-border border-y border-border">
            {services.map((service, index) => {
              const Icon = serviceIconMap[service.icon] ?? BookOpen;
              return (
                <Reveal key={service.slug} delay={index * 0.04}>
                  <article
                    id={service.slug}
                    className="scroll-mt-28 grid items-start gap-6 py-10 sm:gap-8 sm:py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
                  >
                    <div className="lg:col-span-5">
                      <Icon className="h-7 w-7 text-primary sm:h-8 sm:w-8" />
                      <h2 className="mt-4 font-display text-2xl text-balance sm:mt-5 sm:text-3xl lg:text-4xl lg:text-5xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base font-medium text-primary">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="lg:col-span-7">
                      <p className="text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
                        {service.description}
                      </p>
                      <Button
                        asChild
                        variant="link"
                        className="mt-6 h-11 px-0 text-base text-primary"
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
