import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { serviceDetails, servicePath } from "@/lib/service-pages";
import { serviceIconMap } from "@/lib/service-icons";
import { RevealMask, StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

export function ServicesSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <div>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <RevealMask>
                <h2 className="display-lg font-display">
                  Bookkeeping, AP, AR, payroll, property, CFO.
                  <span className="block text-muted-foreground">
                    One partner through every stage.
                  </span>
                </h2>
              </RevealMask>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                Start with clean monthly books. Add payables, receivables, payroll,
                property management accounting, or fractional CFO when the
                business asks for it, without switching firms or re-explaining
                your chart of accounts.
              </p>
            </div>
            <Button
              asChild
              variant="quiet"
              size="cta"
              className="w-full shrink-0 sm:w-auto"
            >
              <Link href="/services">
                All services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <StaggerChildren className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {serviceDetails.map((service) => {
            const Icon = serviceIconMap[service.icon] ?? BookOpen;
            return (
              <StaggerItem key={service.slug} className="h-full">
                <Link
                  href={servicePath(service.slug)}
                  className="tile card-lift group flex h-full flex-col p-6 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-7"
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground"
                    aria-hidden
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-6 font-display text-xl sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-primary">
                    {service.tagline}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {service.description}
                  </p>
                  <span className="rule mt-6 inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </SiteShell>
    </section>
  );
}
