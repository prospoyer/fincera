import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import type { Article, ArticleBlock } from "@/lib/blog";
import {
  articleAuthor,
  articleHeadings,
  articleWordCount,
  articleReadingTime,
  blogPath,
  formatArticleDate,
  getAllArticleSlugs,
  getArticle,
  getRelatedArticles,
} from "@/lib/blog";
import { ArticleVignette } from "@/components/graphics/article-vignette";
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

function ArticleBlockView({
  block,
  id,
}: {
  block: ArticleBlock;
  /** Anchor for the contents list. Only ever set on a `heading`. */
  id?: string;
}) {
  switch (block.kind) {
    case "heading":
      return (
        /* `scroll-mt` clears the fixed site header when a contents link jumps here. */
        <h2
          id={id}
          className="display-md mt-12 scroll-mt-24 font-display first:mt-0 sm:mt-16"
        >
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
      <MetaRule />
      {/*
        The firm, not a person. Attributing a piece to one of the names on the
        about page would assert that a specific individual wrote it, and those
        names are placeholders.
      */}
      <span>By {articleAuthor(article)}</span>
      {/*
        Only when the body has actually changed. A revision line on a piece
        that has never been revised is furniture pretending to be provenance —
        the field exists so that a real edit can say so.
      */}
      {article.updated ? (
        <>
          <MetaRule />
          <span>
            Updated{" "}
            <time dateTime={article.updated}>
              {formatArticleDate(article.updated)}
            </time>
          </span>
        </>
      ) : null}
    </p>
  );
}

/**
 * The contents list.
 *
 * These pieces run to eight sections and the better part of eight thousand
 * pixels, with no way to see the shape of the argument or to get back to a
 * section you half-remember. On a wide screen it sticks beside the prose; on a
 * phone it sits at the top, which is where a printed contents page would be.
 *
 * No JavaScript, and so no highlighted current section: that would cost a
 * client boundary on the one page whose entire job is to be read, and an
 * anchor list is already the whole of what a reader needs here.
 */
type Heading = { id: string; text: string };

function ContentsList({ headings }: { headings: Heading[] }) {
  return (
    <ol className="space-y-3.5 border-l border-border pl-5">
      {headings.map((heading, index) => (
        <li key={heading.id} className="flex gap-3">
          <span
            className="font-mono-stat mt-0.5 text-xs text-accent"
            aria-hidden
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <a
            href={`#${heading.id}`}
            className="text-sm leading-snug text-pretty text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:text-primary"
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Contents({ headings }: { headings: Heading[] }) {
  return (
    <>
      {/*
        Folded away on a phone, open on a wide screen.

        A contents list is a margin object, and on a narrow column it stops
        being one: eight entries would sit between the headline and the first
        sentence, which is the one place this site already refuses to put
        anything — it is the argument the article hero uses for dropping the
        credentials strip. Collapsed, it is one line the reader can ignore or
        open. `details` because that behaviour is native, needs no client
        boundary on the one page whose whole job is to be read, and works
        before any script does.
      */}
      <details className="group border-y border-border py-4 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <span className="eyebrow text-muted-foreground">In this piece</span>
          <span
            aria-hidden
            className="text-xs text-muted-foreground transition-transform duration-300 group-open:rotate-180"
          >
            ▾
          </span>
        </summary>
        <div className="mt-5">
          <ContentsList headings={headings} />
        </div>
      </details>

      <nav
        aria-labelledby="contents-heading"
        className="hidden lg:sticky lg:top-24 lg:block lg:self-start"
      >
        <h2 id="contents-heading" className="eyebrow text-muted-foreground">
          In this piece
        </h2>
        <div className="mt-5">
          <ContentsList headings={headings} />
        </div>
      </nav>
    </>
  );
}

/** One labelled fact in the article's own record card. */
function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border py-2.5 last:border-b-0">
      <dt className="eyebrow text-muted-foreground">{label}</dt>
      <dd className="font-display text-sm text-foreground">{value}</dd>
    </div>
  );
}

/**
 * The right rail.
 *
 * The reading column is capped at a measure, which is correct and which leaves
 * a wide screen with a great deal of nothing on both sides of it. The left
 * side earns its width with the contents list; this is what earns the right.
 *
 * Two things only, and neither repeats the prose. The record card states what
 * the piece is — when it was published, how long, how many sections, what it
 * is about — which the hero says once in a line and which a reader halfway
 * down can no longer see. The plate under it is the one ask, kept small and
 * kept beside the argument rather than only at the end of it.
 *
 * `xl` and up. Below that the measure needs the room more than the rail does,
 * and nothing here is lost: the closing band already carries the same offer.
 */
function ArticleAside({ article }: { article: Article }) {
  const sections = articleHeadings(article).length;

  return (
    <aside
      aria-label="About this article"
      className="hidden xl:sticky xl:top-24 xl:block xl:self-start"
    >
      <div className="tile p-6">
        <p className="eyebrow text-primary">This piece</p>
        <dl className="mt-4">
          <Fact label="Published" value={formatArticleDate(article.published)} />
          {article.updated ? (
            <Fact label="Updated" value={formatArticleDate(article.updated)} />
          ) : null}
          <Fact label="Length" value={`${articleReadingTime(article)} min read`} />
          <Fact label="Words" value={articleWordCount(article).toLocaleString("en-US")} />
          <Fact label="Written by" value={articleAuthor(article)} />
          {sections > 0 ? (
            <Fact label="Sections" value={String(sections)} />
          ) : null}
          <Fact label="Topic" value={article.category} />
        </dl>
      </div>

      {/*
        The ask, in the margin. A navy plate rather than another white tile, so
        it reads as a different kind of object from the record above it and is
        not mistaken for more of the article.
      */}
      <div className="standard-plate mt-5 rounded-[3px] p-6">
        <p className="eyebrow text-accent">Free health check</p>
        <p className="font-display mt-3 text-lg text-balance text-white">
          Behind, or not sure the numbers are right?
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-white/70">
          Thirty minutes with a CPA. We walk your books, and you get the five
          things that set a rate before anyone quotes you one.
        </p>
        <Button asChild variant="gold" size="cta" className="mt-5 w-full">
          <Link href="/book">
            Book a call
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </aside>
  );
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);
  const headings = articleHeadings(article);

  /*
    Anchors aligned to body positions, so the heading a link points at is the
    heading that renders it. Computed once here rather than threaded through
    the block component, which has no business knowing its own ordinal.
  */
  const headingIds = (() => {
    let next = 0;
    return article.body.map((block) =>
      block.kind === "heading" ? headings[next++]?.id : undefined
    );
  })();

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

      {/*
        The same opening as about and the blog index, deliberately.

        This page used to open shorter and without the logo rails, on the
        argument that an article hero has one job and everything above the
        first paragraph is a tax on the reader. That argument is still true in
        isolation and it lost to a stronger one: a reader should not be able to
        tell which route they landed on from the shape of the first screen, and
        an article opening half the height of every other page read as an
        unfinished template rather than as a considered exception.
      */}
      <PageHero
        title={article.title}
        description={article.excerpt}
        wideTitle
        height="index"
      >
        {/*
          Hidden once the record card in the margin takes over.

          The two were saying the same thing at the same time on a wide screen:
          category, date and length in the hero, and again in the panel beside
          the prose a few hundred pixels below. Neither is wrong on its own, so
          the fix is to let exactly one of them exist at any width — the line
          here below `xl`, the panel at `xl` and up, where there is a margin to
          put it in.
        */}
        <div className="xl:hidden">
          <ArticleMeta article={article} />
        </div>
      </PageHero>

      <article>
        <section className="section-pad">
          <SiteShell>
            {/*
              Contents beside the prose rather than above it, once there is a
              column to spare. The measure stays near the `narrow` shell's, so
              the reading line is unchanged — the rail is taken from the margin
              the page already had, not from the text.
            */}
            {/*
              Two columns at `lg`, three at `xl`. The measure is the fixed
              point — it stays near the `narrow` shell's either way — and the
              rails are taken from the margin the page already had rather than
              from the text.
            */}
            <div className="mx-auto grid max-w-[72rem] gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,48rem)] lg:gap-14 xl:max-w-[84rem] xl:grid-cols-[minmax(0,13rem)_minmax(0,46rem)_minmax(0,17rem)] xl:gap-10">
              {headings.length > 1 ? <Contents headings={headings} /> : null}

              {/*
                The body sits on a sheet rather than directly on the band.

                With a contents rail on one side and a record card on the
                other, unbounded prose in the middle read as the gap between
                two objects instead of as the thing they are attached to. The
                same `.tile` the rest of the site uses for something you can
                pick up gives the reading column an edge, and the paper grain
                on it is what stops a large white area going flat.
              */}
              <div className="tile min-w-0 p-6 sm:p-9 lg:p-10 xl:p-12">
                {article.body.map((block, index) => (
                  <ArticleBlockView
                    key={index}
                    block={block}
                    id={headingIds[index]}
                  />
                ))}
              </div>

              <ArticleAside article={article} />
            </div>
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
                  <div className="mb-6 h-14 w-14 text-primary/40 transition-colors group-hover:text-primary/70">
                    <ArticleVignette slug={item.slug} />
                  </div>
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
