import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { services } from "@/lib/site-config";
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
              <h2 className="display-lg font-display">
                Complete financial oversight.
                <span className="block text-muted-foreground">
                  Zero complexity.
                </span>
              </h2>
            </div>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/services">
                All services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <StaggerChildren className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIconMap[service.icon] ?? BookOpen;
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group block h-full border-t border-border pt-8 transition-colors hover:border-primary/40"
                >
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                  <h3 className="mt-5 font-display text-2xl lg:text-3xl">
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
