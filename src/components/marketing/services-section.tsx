import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { serviceDetails, servicePath } from "@/lib/service-pages";
import { serviceIconMap } from "@/lib/service-icons";
import { Reveal } from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

/**
 * The service menu, not the service catalogue.
 *
 * `/services` already prints every title, tagline *and* description; repeating
 * the descriptions here put the same six paragraphs on two pages and made the
 * homepage cards ragged, because the copy runs from two lines to five. The
 * homepage keeps the tagline — one specific promise per line — and sends the
 * detail to the page that exists for it. The card is the link, so the arrow in
 * the opposite corner is the affordance rather than six identical "Learn more"
 * rows.
 *
 * The grid is a real `<ul>`: six services are a list, and screen readers should
 * be told how many there are before the reader starts through them.
 */
export function ServicesSection() {
  return (
    <section className="section-pad" aria-labelledby="services-heading">
      <SiteShell>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <h2 id="services-heading" className="display-lg font-display">
              Bookkeeping, AP, AR, payroll, property, CFO.
              <span className="block text-muted-foreground">
                One partner through every stage.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
              Start with clean monthly books. Add payables, receivables,
              payroll, property management accounting, or fractional CFO when
              the business asks for it, without switching firms or re-explaining
              your chart of accounts.
            </p>
          </div>
          {/* Count derived from the data, so it can never disagree with the grid. */}
          <Button
            asChild
            variant="quiet"
            size="cta"
            className="w-full shrink-0 sm:w-auto"
          >
            <Link href="/services">
              All {serviceDetails.length} services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {serviceDetails.map((service, index) => {
            const Icon = serviceIconMap[service.icon] ?? BookOpen;
            return (
              <li key={service.slug} className="h-full">
                {/* Staggered by column, so a row lands as a row at every width. */}
                <Reveal className="h-full" delay={(index % 3) * 0.07}>
                  <Link
                    href={servicePath(service.slug)}
                    className="tile card-lift group flex h-full flex-col p-6 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:p-7"
                  >
                    <span className="flex items-start justify-between gap-4">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground"
                        aria-hidden
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span
                        className="link-arrow mt-1 text-muted-foreground transition-colors group-hover:text-primary"
                        aria-hidden
                      >
                        <ArrowUpRight className="h-4.5 w-4.5" />
                      </span>
                    </span>
                    <h3 className="mt-6 font-display text-xl text-balance sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {service.tagline}
                    </p>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </SiteShell>
    </section>
  );
}
