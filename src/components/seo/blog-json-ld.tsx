import type { Article } from "@/lib/blog";
import { articleWordCount, blogPath } from "@/lib/blog";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, businessId, seoConfig } from "@/lib/seo/constants";
import { JsonLdScript } from "@/components/seo/json-ld-script";

const blogId = absoluteUrl("/blog");

/*
  Author and publisher are both the firm, by reference to the AccountingService
  node the root layout already emits. Attributing an article to a named person
  would assert an authorship the site does not otherwise claim anywhere — the
  homepage deliberately stopped leaning on one name — and Google is happy with
  an Organization author.
*/
const firm = {
  "@type": "Organization",
  "@id": businessId,
  name: siteConfig.legalName,
  url: siteConfig.url,
};

export function BlogPostingJsonLd({ article }: { article: Article }) {
  const url = absoluteUrl(blogPath(article.slug));

  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: article.title,
    description: article.excerpt,
    articleSection: article.category,
    keywords: [...article.keywords],
    wordCount: articleWordCount(article),
    inLanguage: "en-US",
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    image: absoluteUrl(seoConfig.defaultOgImage),
    author: firm,
    publisher: { "@id": businessId },
    isPartOf: {
      "@type": "Blog",
      "@id": blogId,
      name: `${siteConfig.name} Blog`,
      url: blogId,
    },
  };

  return <JsonLdScript data={data} />;
}

export function BlogJsonLd({ articles }: { articles: readonly Article[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": blogId,
    url: blogId,
    name: `${siteConfig.name} Blog`,
    description:
      "Practical accounting and bookkeeping guidance for founders and operators running US businesses.",
    inLanguage: "en-US",
    publisher: { "@id": businessId },
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      "@id": absoluteUrl(blogPath(article.slug)),
      url: absoluteUrl(blogPath(article.slug)),
      headline: article.title,
      description: article.excerpt,
      datePublished: article.published,
      dateModified: article.updated ?? article.published,
      author: firm,
    })),
  };

  return <JsonLdScript data={data} />;
}
