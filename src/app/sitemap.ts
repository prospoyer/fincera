import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { articles, blogPath } from "@/lib/blog";

/** Approximate last content update — bump when pages change materially. */
const SITE_LAST_UPDATED = "2026-09-10";

const ROUTES: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  /** Article dates are real; everything else shares the site-wide stamp. */
  lastModified?: string;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/book", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  ...articles.map((article) => ({
    path: blogPath(article.slug),
    changeFrequency: "yearly" as const,
    priority: 0.7,
    lastModified: article.updated ?? article.published,
  })),
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookies", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/disclaimer", changeFrequency: "yearly", priority: 0.3 },
  { path: "/accessibility", changeFrequency: "yearly", priority: 0.3 },
  { path: "/email-policy", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteLastModified = new Date(SITE_LAST_UPDATED);

  return ROUTES.map(({ path, changeFrequency, priority, lastModified }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: lastModified
      ? new Date(`${lastModified}T00:00:00Z`)
      : siteLastModified,
    changeFrequency,
    priority,
  }));
}
