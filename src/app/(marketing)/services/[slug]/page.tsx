import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen, Check } from "lucide-react";
import {
  getAllServiceSlugs,
  getServiceDetail,
  servicePath,
} from "@/lib/service-pages";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { ServiceJsonLd } from "@/components/seo/service-json-ld";
import { serviceIconMap } from "@/lib/service-icons";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";

import { Button } from "@/components/ui/button";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) return {};

  return createPageMetadata({
    path: servicePath(slug),
    title: service.title,
    description: service.metaDescription,
    openGraphTitle: `${service.title} | Fincera Accounting`,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) notFound();

  const Icon = serviceIconMap[service.icon] ?? BookOpen;
  const related = service.relatedSlugs
    .map((relatedSlug) => getServiceDetail(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <ServiceJsonLd service={service} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: servicePath(slug) },
        ]}
      />
      <PageHero
        title={service.tagline}
        description={service.intro}
        wideTitle
      >
        <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
          <Link href="/book">
            Free books health check
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </Button>
      </PageHero>

      <section className="surface-wash section-pad">
        <SiteShell>
          <div className="max-w-3xl">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/12 bg-white text-primary"
              aria-hidden
            >
              <Icon className="h-5 w-5" />
            </span>
            <h2 className="display-lg font-display">What you get</h2>
            <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              {service.description}
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <div key={item}>
                <li className="tile flex h-full gap-3 p-5 sm:p-6">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  <span className="text-base leading-relaxed text-foreground/85">
                    {item}
                  </span>
                </li>
              </div>
            ))}
          </ul>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
              <h2 className="display-lg font-display">
                Who this is for.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Teams that need a dedicated partner — not another software login
                or a shared support queue.
              </p>
            </div>
            <ul className="lg:col-span-7">
              {service.idealFor.map((item, index) => (
                <div key={item}>
                  <li
                    className={`flex gap-3.5 pb-6 text-base leading-relaxed text-foreground/85 sm:text-lg ${
                      index === 0 ? "" : "rule pt-6"
                    }`}
                  >
                    <Check
                      className="mt-1.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    {item}
                  </li>
                </div>
              ))}
            </ul>
          </div>
        </SiteShell>
      </section>

      <section className="surface-wash-deep section-pad">
        <SiteShell>
          <div className="max-w-3xl">
            <h2 className="display-lg font-display">How it works</h2>
          </div>
          <ol className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-3">
            {service.process.map((step, index) => (
              <div key={step.title} className="h-full">
                <li className="tile flex h-full flex-col p-6 sm:p-8">
                  <span className="font-mono-stat text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display-md mt-5 font-display">{step.title}</h3>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </li>
              </div>
            ))}
          </ol>
        </SiteShell>
      </section>

      {related.length > 0 ? (
        <section className="section-pad">
          <SiteShell>
            <div className="max-w-3xl">
              <h2 className="display-lg font-display">
                Add the next piece when you need it.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Most clients start with one service and add others as the
                business grows — same bookkeeper, same CPA oversight.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => {
                const RelatedIcon = serviceIconMap[item.icon] ?? BookOpen;
                return (
                  <div key={item.slug} className="h-full">
                    <Link
                      href={servicePath(item.slug)}
                      className="tile card-lift group flex h-full flex-col p-6 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-7"
                    >
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/8 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground"
                        aria-hidden
                      >
                        <RelatedIcon className="h-4.5 w-4.5" />
                      </span>
                      <h3 className="mt-6 font-display text-xl sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {item.tagline}
                      </p>
                      <span className="rule mt-6 inline-flex items-center gap-1.5 pt-4 text-sm font-medium transition-colors group-hover:text-primary">
                        Learn more
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </div>
                );
              })}
            </div>
            <Button
              asChild
              variant="quiet"
              size="cta-lg"
              className="mt-12 w-full sm:w-auto"
            >
              <Link href="/services">
                View all services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </SiteShell>
        </section>
      ) : null}

      <CtaSection />
    </>
  );
}
