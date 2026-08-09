import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getTool, tools, toolPath } from "@/lib/tools";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { ScopingTool } from "@/components/marketing/scoping-tool";
import { HealthCheckTool } from "@/components/marketing/health-check-tool";
import { CloseDateTool } from "@/components/marketing/close-date-tool";
import { Button } from "@/components/ui/button";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};

  return createPageMetadata({
    path: toolPath(slug),
    title: tool.title,
    description: tool.description,
    openGraphTitle: `${tool.title} | Fincera`,
  });
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const others = tools.filter((t) => t.slug !== slug);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: tool.title, path: toolPath(slug) },
        ]}
      />
      <PageHero
        title={tool.tagline}
        description={tool.description}
        showCredentials={false}
        aside={
          slug === "scope" ? (
            <ScopingTool />
          ) : slug === "books-health" ? (
            <HealthCheckTool />
          ) : (
            <CloseDateTool />
          )
        }
      >
        <p className="font-mono-stat text-xs text-muted-foreground">
          Takes about {tool.minutes} · No sign-up
        </p>
      </PageHero>

      <section className="section-pad">
        <SiteShell>
          <div className="max-w-3xl">
            <h2 className="display-lg font-display">While you are here</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              The other tools answer different questions, and none of them need
              an email address either.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={toolPath(other.slug)}
                className="tile card-lift group flex flex-col p-6 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-8"
              >
                <span className="font-mono-stat text-[0.6875rem] text-muted-foreground">
                  {other.minutes}
                </span>
                <h3 className="mt-4 font-display text-xl sm:text-2xl">
                  {other.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {other.tagline}
                </p>
                <span className="rule mt-6 inline-flex items-center gap-1.5 pt-4 text-sm font-medium transition-colors group-hover:text-primary">
                  Open the tool
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <Button
            asChild
            variant="quiet"
            size="cta-lg"
            className="mt-12 w-full sm:w-auto"
          >
            <Link href="/tools">
              All tools
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
