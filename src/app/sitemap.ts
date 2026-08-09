import { siteConfig } from "@/lib/site-config";
import { getAllServiceSlugs, servicePath } from "@/lib/service-pages";
import { tools, toolPath } from "@/lib/tools";

/** Approximate last content update — bump when pages change materially. */
const SITE_LAST_UPDATED = "2026-08-09";

const ROUTES: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/book", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  ...getAllServiceSlugs().map((slug) => ({
    path: servicePath(slug),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  })),
  { path: "/tools", changeFrequency: "monthly", priority: 0.85 },
  ...tools.map((tool) => ({
    path: toolPath(tool.slug),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  })),
  { path: "/pricing", changeFrequency: "monthly", priority: 0.85 },
  { path: "/reviews", changeFrequency: "weekly", priority: 0.85 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/resources", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cookies", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap() {
  const lastModified = new Date(SITE_LAST_UPDATED);

  return ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
