import { siteConfig } from "@/lib/site-config";

/** Shared SEO constants — single source for OG images, locale, and default keywords. */
export const seoConfig = {
  locale: "en_US",
  defaultOgImage: "/opengraph-image",
  defaultOgImageAlt: `${siteConfig.name} — Dedicated bookkeeping and CPA oversight in New York`,
  twitterCard: "summary_large_image" as const,
  siteKeywords: [
    "bookkeeping New York",
    "CPA supervised bookkeeping",
    "remote bookkeeper USA",
    "QuickBooks ProAdvisor",
    "accounts payable outsourcing",
    "fractional CFO New York",
    "small business accounting",
    "monthly bookkeeping services",
  ],
} as const;

export function absoluteUrl(path: string) {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const businessId = `${siteConfig.url}/#business`;
export const websiteId = `${siteConfig.url}/#website`;
