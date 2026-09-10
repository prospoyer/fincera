import { siteConfig } from "@/lib/site-config";

/** Shared SEO constants — single source for OG images, locale, and default keywords. */
export const seoConfig = {
  locale: "en_US",
  defaultOgImage: "/opengraph-image",
  defaultOgImageAlt: `${siteConfig.name} — Bookkeeping, AP & AR, payroll and fractional CFO for US businesses`,
  twitterCard: "summary_large_image" as const,
  /*
    The four services and the five industries, then local intent.

    National intent leads because the firm serves the whole US; the New York
    term stays for the local pack. The industry terms are the ones a property
    manager or a law firm actually searches — "AppFolio bookkeeping", not
    "real estate accounting solutions". Google ignores the keywords meta for
    ranking, so this list exists to keep the metadata, JSON-LD and llms.txt
    describing the same firm, not to rank.
  */
  siteKeywords: [
    "outsourced bookkeeping services",
    "online bookkeeping services USA",
    "property management bookkeeping",
    "AppFolio bookkeeping",
    "nonprofit bookkeeping",
    "law firm bookkeeping",
    "bookkeeping for PE-backed companies",
    "small business bookkeeping",
    "accounts payable and receivable outsourcing",
    "outsourced payroll services",
    "fractional CFO services",
    "CPA reviewed bookkeeping",
    "bookkeeping New York",
  ],
} as const;

export function absoluteUrl(path: string) {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const businessId = `${siteConfig.url}/#business`;
export const websiteId = `${siteConfig.url}/#website`;
