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
import { Reveal } from "@/components/motion/reveal";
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
        label={service.title}
        title={service.tagline}
        description={service.intro}
        wideTitle
      >
        <Button
          asChild
          className="glow-brand h-12 w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
          size="lg"
        >
          <Link href="/book">
            Discuss {service.title.toLowerCase()}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </PageHero>

      <section className="section-pad border-b border-border bg-card/20">
        <SiteShell>
          <Reveal>
            <div className="flex items-start gap-4">
              <Icon className="mt-1 h-7 w-7 shrink-0 text-primary sm:h-8 sm:w-8" />
              <div className="max-w-3xl">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl">
                  What you get
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {service.description}
                </p>
              </div>
            </div>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:gap-6">
            {service.deliverables.map((item, index) => (
              <Reveal key={item} delay={index * 0.04}>
                <li className="flex gap-3 rounded-2xl border border-border bg-background/50 p-5 sm:p-6">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden
                  />
                  <span className="text-base leading-relaxed text-muted-foreground">
                    {item}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <h2 className="display-lg font-display">Built for</h2>
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                Teams that need a dedicated partner—not another software login
                or a shared support queue.
              </p>
            </Reveal>
            <ul className="space-y-4 lg:col-span-7">
              {service.idealFor.map((item, index) => (
                <Reveal key={item} delay={index * 0.05}>
                  <li className="border-t border-border py-5 text-base leading-relaxed text-muted-foreground sm:py-6 sm:text-lg">
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </SiteShell>
      </section>

      <section className="border-y border-border bg-muted/40 section-pad">
        <SiteShell>
          <Reveal>
            <h2 className="display-lg font-display">How it works</h2>
          </Reveal>
          <ol className="mt-10 space-y-0 sm:mt-12">
            {service.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <li className="grid gap-3 border-t border-border py-8 sm:grid-cols-[3rem_1fr] sm:gap-8 sm:py-10 lg:grid-cols-[4rem_1fr]">
                  <span className="font-mono-stat text-3xl leading-none text-primary/85 sm:text-4xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl lg:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {step.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </SiteShell>
      </section>

      {related.length > 0 ? (
        <section className="section-pad">
          <SiteShell>
            <Reveal>
              <h2 className="display-lg font-display">Often paired with</h2>
              <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
                Most clients start with one service and add others as the
                business grows—same bookkeeper, same CPA oversight.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => {
                const RelatedIcon =
                  serviceIconMap[item.icon] ?? BookOpen;
                return (
                  <Reveal key={item.slug} delay={index * 0.06}>
                    <Link
                      href={servicePath(item.slug)}
                      className="group flex h-full flex-col rounded-2xl border border-border bg-card/30 p-5 transition hover:border-primary/30 sm:p-6"
                    >
                      <RelatedIcon
                        className="h-5 w-5 text-primary"
                        aria-hidden
                      />
                      <h3 className="mt-4 font-display text-xl sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {item.tagline}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                        Learn more
                        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
            <Button
              asChild
              variant="outline"
              className="mt-10 h-12 w-full rounded-full sm:mt-12 sm:w-auto"
              size="lg"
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
