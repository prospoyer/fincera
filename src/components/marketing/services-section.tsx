import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { serviceDetails, servicePath } from "@/lib/service-pages";
import { serviceIconMap } from "@/lib/service-icons";
import {
  Reveal,
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/reveal";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

export function ServicesSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <h2 className="display-lg max-w-3xl font-display text-balance">
                Five chapters of the back office.
                <span className="mt-2 block text-muted-foreground">
                  One partner through all of them.
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-base text-muted-foreground lg:text-lg">
                Start with bookkeeping. Add AP, AR, payroll, or fractional CFO
                when the business asks for more—without switching firms.
              </p>
            </div>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/services">
                All services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <StaggerChildren className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {serviceDetails.map((service) => {
            const Icon = serviceIconMap[service.icon] ?? BookOpen;
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={servicePath(service.slug)}
                  className="group block h-full border-t border-border pt-6 transition-colors hover:border-primary/40 sm:pt-8"
                >
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                  <h3 className="mt-4 font-display text-xl sm:mt-5 sm:text-2xl lg:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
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
