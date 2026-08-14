import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import type { Article, ArticleBlock } from "@/lib/blog";
import {
  articleReadingTime,
  blogPath,
  formatArticleDate,
  getAllArticleSlugs,
  getArticle,
  getRelatedArticles,
} from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BlogPostingJsonLd } from "@/components/seo/blog-json-ld";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { CtaSection } from "@/components/marketing/cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

type PageProps = {
  /* `params` is a Promise in this version of Next — await it, never read it directly. */
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return createPageMetadata({
    path: blogPath(slug),
    title: article.metaTitle,
    description: article.metaDescription,
    openGraphTitle: `${article.title} | Fincera Accounting`,
    keywords: [...article.keywords],
  });
}

/* Body prose. Solid, high-contrast ink rather than muted grey — this is the
   one place on the site where someone reads a thousand words in a row. */
const PROSE =
  "text-base leading-[1.75] text-foreground/85 sm:text-lg sm:leading-[1.8]";

function ArticleBlockView({ block }: { block: ArticleBlock }) {
  switch (block.kind) {
    case "heading":
      return (
        <h2 className="display-md mt-12 font-display first:mt-0 sm:mt-16">
          {block.text}
        </h2>
      );

    case "paragraph":
      return <p className={`mt-6 first:mt-0 ${PROSE}`}>{block.text}</p>;

    case "list":
      return (
        <ul role="list" className="mt-6 space-y-4 first:mt-0">
          {block.items.map((item) => (
            <li key={item} className={`flex gap-4 ${PROSE}`}>
              {/* Gold reads as a mark here, never as text. */}
              <span
                aria-hidden
                className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="mt-8 first:mt-0">
          {block.items.map((item, index) => (
            <li
              key={item.title}
              className={index === 0 ? "" : "rule mt-8 pt-8"}
            >
              <span className="font-mono-stat text-xs text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl text-pretty sm:text-2xl">
                {item.title}
              </h3>
              <p className={`mt-3 ${PROSE}`}>{item.body}</p>
            </li>
          ))}
        </ol>
      );

    case "callout":
      /*
        The gold bar rather than a gold left border: `.tile` sets its own
        `border` in the same cascade layer as the Tailwind border utilities,
        so a `border-l-accent` here loses to it. A drawn mark inside the tile
        is also the honest use of the accent — fill, never text.
      */
      return (
        <aside className="tile mt-10 p-6 first:mt-0 sm:p-8">
          <span aria-hidden className="block h-1 w-10 bg-accent" />
          <p className="mt-5 font-display text-lg font-semibold sm:text-xl">
            {block.title}
          </p>
          <p className={`mt-3 ${PROSE}`}>{block.text}</p>
        </aside>
      );
  }
}

/*
  Hairline between the meta facts. A drawn rule rather than a slash character:
  a separator glyph would be text the contrast rule applies to, and at the
  weight this wants to be it could not pass. A 1px rule is not text.
*/
function MetaRule() {
  return (
    <span
      aria-hidden
      className="h-3 w-px shrink-0 bg-white/30"
    />
  );
}

/*
  Sits on the navy hero, so it is tinted from white rather than using
  `muted-foreground` — that token is a dark navy meant for paper, and on the
  hero it rendered as navy on navy.
*/
function ArticleMeta({ article }: { article: Article }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-white/60">
      <span className="font-mono-stat text-xs tracking-[0.1em] text-accent uppercase">
        {article.category}
      </span>
      <MetaRule />
      <time dateTime={article.published}>
        {formatArticleDate(article.published)}
      </time>
      <MetaRule />
      <span>{articleReadingTime(article)} min read</span>
    </p>
  );
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);

  return (
    <>
      <BlogPostingJsonLd article={article} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.title, path: blogPath(article.slug) },
        ]}
      />

      {/* No credential strip here: it would sit between the headline and the
          first paragraph, which is the one place a reader wants nothing. */}
      <PageHero
        title={article.title}
        description={article.excerpt}
        wideTitle
        compact
        showCredentials={false}
      >
        <ArticleMeta article={article} />
      </PageHero>

      <article>
        <section className="section-pad">
          <SiteShell narrow>
            {article.body.map((block, index) => (
              <ArticleBlockView key={index} block={block} />
            ))}
          </SiteShell>
        </section>

        <section
          aria-labelledby="takeaways-heading"
          className="surface-wash-deep section-pad-sm"
        >
          <SiteShell narrow>
            <h2 id="takeaways-heading" className="display-md font-display">
              The short version
            </h2>
            <ul role="list" className="mt-8 space-y-5">
              {article.takeaways.map((item) => (
                <li
                  key={item}
                  className="flex gap-3.5 text-base leading-relaxed text-foreground/85 sm:text-lg"
                >
                  <span
                    aria-hidden
                    className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent"
                  >
                    <Check
                      className="h-3 w-3 text-accent-foreground"
                      strokeWidth={3}
                    />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SiteShell>
        </section>
      </article>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="section-pad">
          <SiteShell>
            <h2 id="related-heading" className="display-lg font-display">
              Keep reading.
            </h2>

            <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={blogPath(item.slug)}
                  className="tile card-lift group flex h-full flex-col p-6 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-8"
                >
                  <span className="eyebrow text-primary">{item.category}</span>
                  <h3 className="mt-5 font-display text-xl text-pretty sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.excerpt}
                  </p>
                  <span className="rule link-arrow mt-6 inline-flex items-center gap-1.5 pt-4 text-sm font-medium transition-colors group-hover:text-primary">
                    Read — {articleReadingTime(item)} min
                    <ArrowUpRight className="h-4 w-4" />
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
              <Link href="/blog">
                All articles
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
