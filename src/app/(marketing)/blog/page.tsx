import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  articleReadingTime,
  articles,
  blogPath,
  formatArticleDate,
} from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BlogJsonLd } from "@/components/seo/blog-json-ld";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { CtaSection } from "@/components/marketing/cta-section";
import { HeroIndexAside } from "@/components/marketing/hero-aside";
import { PageHero } from "@/components/marketing/page-hero";
import { SiteShell } from "@/components/marketing/site-shell";

export const metadata: Metadata = createPageMetadata({
  path: "/blog",
  title: "Blog",
  description:
    "Practical notes on month-end close, working with an accountant, and the sales tax and 1099 work that catches US founders out. Written by the people doing the closes.",
  keywords: [
    "small business bookkeeping blog",
    "month end close checklist",
    "when to hire a bookkeeper",
    "ecommerce sales tax guide",
    "1099 filing small business",
  ],
});

export default function BlogIndexPage() {
  return (
    <>
      <BlogJsonLd articles={articles} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      <PageHero
        title="What we would tell you on the call"
        description="No listicles and no news roundups. Each piece is one thing we end up explaining often enough that it was worth writing down properly — the checklist, the trade-off, the deadline that arrives sooner than people expect."
        aside={
          <HeroIndexAside
            label="In this section"
            meta={`${articles.length} articles`}
            items={articles.map((article) => ({
              title: article.title,
              href: blogPath(article.slug),
            }))}
          />
        }
      />

      <section aria-labelledby="articles-heading" className="section-pad">
        <SiteShell>
          <div className="max-w-3xl">
            <h2 id="articles-heading" className="display-lg font-display">
              Every article, in full.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Nothing here is gated, and none of it asks for an email address to
              finish reading.
            </p>
          </div>

          <ul
            role="list"
            className="mt-12 divide-y divide-border border-y border-border sm:mt-16"
          >
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={blogPath(article.slug)}
                  className="group grid gap-5 py-8 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-10 sm:py-10 lg:py-12"
                >
                  <div className="min-w-0">
                    {/*
                      Category, date and length in one row above the title.
                      Separated by a drawn hairline rather than a slash: a
                      separator character is text, and at the weight this wants
                      to be it would not carry the contrast the rest does.
                    */}
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
                      <span className="eyebrow text-primary">
                        {article.category}
                      </span>
                      <span
                        aria-hidden
                        className="h-3 w-px shrink-0 bg-muted-foreground/35"
                      />
                      <time dateTime={article.published}>
                        {formatArticleDate(article.published)}
                      </time>
                      <span
                        aria-hidden
                        className="h-3 w-px shrink-0 bg-muted-foreground/35"
                      />
                      <span>{articleReadingTime(article)} min read</span>
                    </p>

                    <h3 className="display-md mt-4 font-display text-pretty transition-colors group-hover:text-primary">
                      {article.title}
                    </h3>
                    <p className="prose-width mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {article.excerpt}
                    </p>
                  </div>

                  <span className="link-arrow inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-medium text-primary sm:justify-self-end">
                    Read
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
