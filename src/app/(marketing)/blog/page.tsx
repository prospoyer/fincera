import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  articleHeadings,
  articleReadingTime,
  articles,
  blogPath,
  formatArticleDate,
} from "@/lib/blog";
import { ArticleVignette } from "@/components/graphics/article-vignette";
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

type IndexArticle = (typeof articles)[number];

/**
 * Date, length and depth, on one line at the foot of a card.
 *
 * Separated by a drawn hairline rather than a slash: a separator character is
 * text, and at the weight this wants to be it would not carry the contrast the
 * rest of the row does.
 *
 * The section count is the one fact an index normally withholds and a reader
 * actually wants — it is the difference between a note and a piece of work,
 * and unlike reading time it is not an estimate. It is counted from the
 * article's own headings, so it cannot drift from what the page renders.
 */
function ArticleFacts({ article }: { article: IndexArticle }) {
  const sections = articleHeadings(article).length;

  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-muted-foreground">
      <time dateTime={article.published}>
        {formatArticleDate(article.published)}
      </time>
      <span aria-hidden className="h-2.5 w-px shrink-0 bg-muted-foreground/35" />
      <span>{articleReadingTime(article)} min read</span>
      {sections > 0 ? (
        <>
          <span
            aria-hidden
            className="h-2.5 w-px shrink-0 bg-muted-foreground/35"
          />
          <span>
            {sections} section{sections === 1 ? "" : "s"}
          </span>
        </>
      ) : null}
    </p>
  );
}

/** One labelled fact in the lead card's panel. */
function LeadFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-border py-3 last:border-b-0">
      <dt className="eyebrow text-muted-foreground">{label}</dt>
      <dd className="font-display text-sm text-foreground sm:text-base">
        {value}
      </dd>
    </div>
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
        The interior-page hero shape, which is the about page's rather than the
        home page's.

        Three shapes existed. The home hero reserves a full viewport because it
        is the landing page and the fold is doing work there. The about page's
        hero is padding only, sized by its content, with the logo rails under
        it. `PageHero` without `compact` reserved a viewport like the home page
        — which on an index whose entire content is writing put the first
        article roughly 1,350px down, behind a screen of navy showing none of
        it.

        `compact` drops the viewport floor and matches about. The rails stay,
        because they are what makes an interior page look like the others.
      */}
      <PageHero
        height="index"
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
            Boxes, and the newest piece in the biggest one.

            The index used to be ruled rows: a hairline, a title, an excerpt in
            a second column, repeated. It read as a table of contents for a
            document rather than as a set of things worth reading, and with the
            library at seven pieces the rows had started to run together.

            Each piece is now the same near-square tile the rest of the site
            uses for an object you can pick up, and each one carries what a
            reader decides on: what it is about, how long it is, and how much
            of it there is. The lead keeps a panel of those facts set out in
            full, because the newest piece is the one being recommended and a
            recommendation should show its working.
          */}
          <ul role="list" className="grid gap-5 sm:gap-6 lg:grid-cols-3">
            {lead ? (
              <li className="lg:col-span-3">
                <Link
                  href={blogPath(lead.slug)}
                  className="tile card-lift group grid gap-8 p-7 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-14 lg:p-11"
                  /* The gold hairline marks the lead without a badge saying so. */
                  style={{ borderTop: "3px solid var(--accent)" }}
                >
                  <div className="min-w-0 sm:flex sm:gap-7 lg:gap-8">
                    {/*
                      Beside the headline, not stranded above the facts.

                      In the panel it sat alone over a column of figures and
                      belonged to neither — a mark identifies the piece, so it
                      goes with the piece's name. The tiles below already lead
                      with theirs; this is the same move at the lead's scale.
                    */}
                    <div className="mb-6 h-16 w-16 shrink-0 text-primary/40 sm:mb-0 sm:h-20 sm:w-20 lg:h-24 lg:w-24">
                      <ArticleVignette slug={lead.slug} />
                    </div>

                    <div className="min-w-0">
                    <span className="eyebrow text-primary">
                      {lead.category}
                    </span>
                    <h3 className="display-md mt-5 font-display text-pretty transition-colors group-hover:text-primary">
                      {lead.title}
                    </h3>
                    <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-muted-foreground lg:text-lg">
                      {lead.excerpt}
                    </p>
                    <span className="link-arrow mt-7 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary">
                      Read the piece
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    </div>
                  </div>

                  <dl className="lg:border-l lg:border-border lg:pl-10">
                    <LeadFact label="Published" value={formatArticleDate(lead.published)} />
                    <LeadFact label="Length" value={`${articleReadingTime(lead)} min read`} />
                    <LeadFact label="Sections" value={String(articleHeadings(lead).length)} />
                    <LeadFact label="Topic" value={lead.category} />
                  </dl>
                </Link>
              </li>
            ) : null}

            {rest.map((article) => (
              <li key={article.slug}>
                <Link
                  href={blogPath(article.slug)}
                  className="tile card-lift group flex h-full flex-col p-6 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-7"
                >
                  <div className="mb-6 h-14 w-14 text-primary/40 transition-colors group-hover:text-primary/70">
                    <ArticleVignette slug={article.slug} />
                  </div>
                  <span className="eyebrow text-primary">
                    {article.category}
                  </span>
                  <h3 className="font-display mt-4 text-xl text-pretty transition-colors group-hover:text-primary sm:text-2xl">
                    {article.title}
                  </h3>
                  {/*
                    `flex-1` on the excerpt is what keeps the fact strips
                    aligned along the bottom of a row whose titles wrap to
                    different depths.
                  */}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                  <div className="rule mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-4">
                    <ArticleFacts article={article} />
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                      aria-hidden
                    />
                  </div>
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
