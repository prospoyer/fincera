import { siteConfig } from "@/lib/site-config";

/** Shared SEO constants — single source for OG images, locale, and default keywords. */
export const seoConfig = {
  locale: "en_US",
  defaultOgImage: "/opengraph-image",
  defaultOgImageAlt: `${siteConfig.name} — Dedicated bookkeeping and CPA oversight for US businesses`,
  twitterCard: "summary_large_image" as const,
  /*
    Local and national intent both kept. The firm is New York-based but serves
    the whole US, so dropping the city terms would lose the local pack while
    dropping the national terms would understate the service area.
  */
  siteKeywords: [
    "online bookkeeping services USA",
    "remote bookkeeper USA",
    "CPA supervised bookkeeping",
    "nationwide bookkeeping services",
    "outsourced accounting for small business",
    "QuickBooks ProAdvisor",
    "accounts payable outsourcing",
    "property management accounting",
    "fractional CFO services",
    "bookkeeping New York",
    "fractional CFO New York",
    "monthly bookkeeping services",
  ],
} as const;

export function absoluteUrl(path: string) {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const businessId = `${siteConfig.url}/#business`;
export const websiteId = `${siteConfig.url}/#website`;
