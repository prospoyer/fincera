import { siteConfig } from "@/lib/site-config";

export default function sitemap() {
  const routes = [
    "",
    "/services",
    "/pricing",
    "/about",
    "/faq",
    "/resources",
    "/reviews",
    "/book",
    "/privacy",
    "/cookies",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1 : route === "/book" ? 0.9 : 0.8,
  }));
}
