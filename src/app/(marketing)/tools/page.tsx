import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, ClipboardList, Stethoscope } from "lucide-react";
import { tools, toolPath } from "@/lib/tools";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { HeroIndexAside } from "@/components/marketing/hero-aside";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/tools",
  title: "Free Accounting Tools",
  description:
    "Free tools from Fincera: scope your bookkeeping engagement, check what shape your books are in, and see when your first monthly close would land. No sign-up.",
  openGraphTitle: "Free Accounting Tools | Fincera",
});

const ICONS = { ClipboardList, Stethoscope, CalendarClock } as const;

export default function ToolsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
        ]}
      />
      <PageHero
        title="Answer a few questions. Get something useful."
        description="Three tools that give you a straight answer without a sales call attached. Nothing needs an email address, and none of them pretend to have seen your books."
        aside={
          <HeroIndexAside
            label="The tools"
            meta={`${tools.length} free`}
            items={tools.map((t) => ({
              title: t.title,
              href: toolPath(t.slug),
            }))}
          />
        }
      >
        <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
          <Link href={toolPath("books-health")}>
            Start with the health check
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </Button>
      </PageHero>

      <section className="section-pad">
        <SiteShell>
          <StaggerChildren className="grid gap-5 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = ICONS[tool.icon as keyof typeof ICONS] ?? ClipboardList;
              return (
                <StaggerItem key={tool.slug} className="h-full">
                  <Link
                    href={toolPath(tool.slug)}
                    className="tile card-lift group flex h-full flex-col p-6 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground"
                        aria-hidden
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono-stat text-[0.6875rem] text-muted-foreground">
                        {tool.minutes}
                      </span>
                    </div>
                    <h2 className="mt-6 font-display text-xl sm:text-2xl">
                      {tool.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-primary">
                      {tool.tagline}
                    </p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {tool.description}
                    </p>
                    <span className="rule mt-6 inline-flex items-center gap-1.5 pt-4 text-sm font-medium transition-colors group-hover:text-primary">
                      Open the tool
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerChildren>

          <div className="surface-wash tile-flat mt-12 border-ink/10 px-6 py-10 sm:mt-16 sm:px-10 sm:py-12">
            <h2 className="display-md max-w-2xl font-display">
              Still want to know what it costs?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
              We do not sell packages, so there is no price list. The pricing
              page explains what actually sets your rate, and the scoping tool
              tells you which shape of engagement you are looking at.
            </p>
            <Button
              asChild
              variant="quiet"
              size="cta-lg"
              className="mt-8 w-full sm:w-auto"
            >
              <Link href="/pricing">
                How pricing works
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
