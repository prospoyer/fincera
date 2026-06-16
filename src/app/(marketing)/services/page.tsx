import type { Metadata } from "next";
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
import { CtaSection } from "@/components/marketing/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Bookkeeping, accounts payable, accounts receivable, payroll, and fractional CFO services for growing businesses.",
};

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  ArrowUpRight,
  TrendingUp,
  LineChart,
  Users,
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionLabel>Services</SectionLabel>
            <h1 className="mt-4 max-w-4xl font-display text-5xl tracking-tight sm:text-6xl">
              Everything your back office needs—
              <span className="headline-gradient italic"> in one partner</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              From daily bookkeeping to board-ready CFO guidance, Fincera
              combines dedicated accountants with modern automation so you can
              scale without the spreadsheet chaos.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-6">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] ?? BookOpen;
              const isEven = index % 2 === 0;
              return (
                <Reveal key={service.slug} delay={index * 0.05}>
                  <article
                    className={`grid items-center gap-8 rounded-[2rem] border border-border bg-card/40 p-8 lg:grid-cols-12 lg:p-12 ${
                      isEven ? "" : "lg:[&>div:first-child]:order-2"
                    }`}
                  >
                    <div className="lg:col-span-5">
                      <Icon className="h-8 w-8 text-copper" />
                      <h2 className="mt-4 font-display text-3xl sm:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-2 font-mono-stat text-xs uppercase tracking-[0.18em] text-copper">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="lg:col-span-7">
                      <p className="text-base leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                      <Button asChild variant="link" className="mt-4 px-0 text-copper">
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
        </div>
      </section>

      <CtaSection />
    </>
  );
}
