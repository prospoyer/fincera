import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { ServicesJsonLd } from "@/components/seo/services-json-ld";
import { serviceDetails, servicePath } from "@/lib/service-pages";
import { serviceIconMap } from "@/lib/service-icons";
import { HeroIndexAside } from "@/components/marketing/hero-aside";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/services",
  title: "Accounting Services",
  description:
    "Bookkeeping, accounts payable, accounts receivable, payroll, and fractional CFO from a dedicated US-wide team. QuickBooks ProAdvisor bookkeepers with CPA oversight.",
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
        title="The back office, told as one continuous story"
        description="Start with clean books. Add payables, receivables, payroll, property management accounting, or fractional CFO when growth demands it, without changing who knows your chart of accounts."
        aside={
          <HeroIndexAside
            label="What we run"
            meta={`${serviceDetails.length} services`}
            items={serviceDetails.map((s) => ({
              title: s.title,
              href: servicePath(s.slug),
            }))}
          />
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
            <Link href="/book">
              Free books health check
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="quiet" size="cta-lg" className="w-full sm:w-auto">
            <Link href="/pricing">How pricing works</Link>
          </Button>
        </div>
      </PageHero>

      <section className="section-pad">
        <SiteShell>
          <StaggerChildren className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:gap-10">
            {serviceDetails.map((service) => {
              const Icon = serviceIconMap[service.icon] ?? BookOpen;
              return (
                <StaggerItem key={service.slug} className="h-full">
                  <article className="tile card-lift flex h-full flex-col p-6 sm:p-8 lg:p-10">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/8 text-primary"
                      aria-hidden
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="display-md font-display">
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
                      className="mt-6 h-auto justify-start p-0 text-base"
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

          <div className="mt-12 sm:mt-16">
            <div className="surface-wash tile-flat border-ink/10 px-6 py-10 sm:px-10 sm:py-12">
              <h2 className="display-md max-w-2xl font-display">
                Most engagements begin with bookkeeping or a cleanup.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
                A free CPA discovery call maps your stack, your volume, and the
                right first chapter — Essentials, Growth, or Executive.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  asChild
                  variant="gold"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link href="/book">
                    Free books health check
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="quiet"
                  size="cta-lg"
                  className="w-full sm:w-auto"
                >
                  <Link href="/pricing">
                    How pricing works
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
