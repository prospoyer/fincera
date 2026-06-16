import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  LineChart,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";
import {
  Reveal,
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  ArrowUpRight,
  TrendingUp,
  LineChart,
  Users,
};

export function ServicesSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <SectionLabel>What we do</SectionLabel>
              <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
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

        <StaggerChildren className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? BookOpen;
            return (
              <StaggerItem key={service.slug}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card/60 p-7 transition duration-500 hover:border-copper/30 hover:bg-card">
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-copper/5 transition group-hover:bg-copper/10" />
                  <Icon className="h-6 w-6 text-copper" aria-hidden />
                  <h3 className="mt-6 font-display text-2xl">{service.title}</h3>
                  <p className="mt-1 font-mono-stat text-xs uppercase tracking-[0.16em] text-copper">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
