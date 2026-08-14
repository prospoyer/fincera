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
import { PageHero } from "@/components/marketing/page-hero";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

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

/**
 * Category, date and length in one row above a title.
 *
 * Separated by a drawn hairline rather than a slash: a separator character is
 * text, and at the weight this wants to be it would not carry the contrast the
 * rest of the row does.
 */
function ArticleMeta({ article }: { article: (typeof articles)[number] }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
      <span className="font-mono-stat text-xs tracking-[0.1em] text-primary uppercase">
        {article.category}
      </span>
      <span aria-hidden className="h-3 w-px shrink-0 bg-muted-foreground/35" />
      <time dateTime={article.published}>
        {formatArticleDate(article.published)}
      </time>
      <span aria-hidden className="h-3 w-px shrink-0 bg-muted-foreground/35" />
      <span>{articleReadingTime(article)} min read</span>
    </p>
  );
}

export default function BlogIndexPage() {
  /*
    Newest first. `articles` is authored in publication order, so the lead is
    taken from the end rather than assuming the array is already sorted for
    display.
  */
  const ordered = [...articles].sort((a, b) =>
    b.published.localeCompare(a.published)
  );
  const [lead, ...rest] = ordered;

  return (
    <>
      <BlogJsonLd articles={articles} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      {/*
        No aside. It listed the same three articles that the index below lists
        in full, one screen apart — a table of contents for a page you can
        already see all of.
      */}
      <PageHero
        title="What we would tell you on the call"
        description="No listicles and no news roundups. Each piece is one thing we end up explaining often enough that it was worth writing down properly — the checklist, the trade-off, the deadline that arrives sooner than people expect."
      >
        <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
          <Link href="/book">
            Book a 30-minute call with a CPA
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </Button>
        <Button asChild variant="quiet-ink" size="cta-lg" className="w-full sm:w-auto">
          <Link href="#articles-heading">Read the articles</Link>
        </Button>
      </PageHero>

      <section aria-labelledby="articles-heading" className="surface-paper section-pad">
        <SiteShell>
          <h2 id="articles-heading" className="sr-only">
            Articles
          </h2>

          {/*
            The newest piece leads at full width, the rest follow as ruled
            rows. With three articles a uniform grid of three equal cards said
            nothing about which to read first; a lead and an index does.
          */}
          {lead ? (
            <Link
              href={blogPath(lead.slug)}
              className="service-row group grid gap-8 border-b border-border pb-12 focus-visible:outline-none lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-16"
            >
              <div className="min-w-0">
                <ArticleMeta article={lead} />
                <h3 className="display-lg mt-5 font-display text-pretty transition-colors group-hover:text-primary">
                  {lead.title}
                </h3>
              </div>
              <div>
                <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
                  {lead.excerpt}
                </p>
                <span className="link-arrow mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary">
                  Read the piece
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ) : null}

          <ul role="list" className="divide-y divide-border">
            {rest.map((article) => (
              <li key={article.slug}>
                <Link
                  href={blogPath(article.slug)}
                  className="service-row group grid gap-x-16 gap-y-4 py-9 focus-visible:outline-none lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-baseline lg:py-11"
                >
                  <div className="min-w-0">
                    <ArticleMeta article={article} />
                    <h3 className="font-display mt-4 text-2xl text-pretty transition-colors group-hover:text-primary sm:text-3xl">
                      {article.title}
                    </h3>
                  </div>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-sm text-muted-foreground">
            Nothing here is gated, and none of it asks for an email address to
            finish reading.
          </p>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
