import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { ServicesJsonLd } from "@/components/seo/services-json-ld";
import { serviceDetails, servicePath } from "@/lib/service-pages";
import { serviceIconMap } from "@/lib/service-icons";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";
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
          <StaggerChildren className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:gap-10">
            {serviceDetails.map((service) => {
              const Icon = serviceIconMap[service.icon] ?? BookOpen;
              return (
                <StaggerItem key={service.slug}>
                  <article className="flex h-full flex-col rounded-2xl border border-border bg-card/30 p-5 sm:p-8 lg:p-10">
                    <Icon className="h-7 w-7 text-primary sm:h-8 sm:w-8" />
                    <h2 className="mt-4 font-display text-2xl text-balance sm:mt-5 sm:text-3xl lg:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base font-medium text-primary">
                      {service.tagline}
                    </p>
                    <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {service.description}
                    </p>
                    <Button
                      asChild
                      variant="link"
                      className="mt-6 h-11 justify-start px-0 text-base text-primary"
                    >
                      <Link href={servicePath(service.slug)}>
                        Read about {service.title.toLowerCase()}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerChildren>

          <Reveal className="mt-12 sm:mt-16">
            <div className="rounded-2xl border border-border bg-muted/40 px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
              <h2 className="font-display text-2xl sm:text-3xl">
                Not sure where to start?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Most engagements begin with bookkeeping or a cleanup project.
                A free CPA discovery call maps your stack, volume, and the
                right first chapter—Essentials, Growth, or Executive.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  asChild
                  className="h-12 w-full rounded-full sm:w-auto"
                  size="lg"
                >
                  <Link href="/book">
                    Book a free call
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 w-full rounded-full sm:w-auto"
                  size="lg"
                >
                  <Link href="/pricing">
                    View pricing
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
