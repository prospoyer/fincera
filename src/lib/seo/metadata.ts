import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, seoConfig } from "@/lib/seo/constants";

type PageMetadataInput = {
  /** Route path including leading slash, e.g. `/services` */
  path: string;
  /** Short page title (brand suffix applied via layout template) */
  title: string;
  description: string;
  /** Override Open Graph / Twitter title; defaults to `title | Fincera` */
  openGraphTitle?: string;
  keywords?: string[];
  noIndex?: boolean;
};

function socialImages() {
  return [
    {
      url: seoConfig.defaultOgImage,
      width: 1200,
      height: 630,
      alt: seoConfig.defaultOgImageAlt,
    },
  ];
}

export function createPageMetadata({
  path,
  title,
  description,
  openGraphTitle,
  keywords,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = openGraphTitle ?? `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    keywords: keywords ?? [...seoConfig.siteKeywords],
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: seoConfig.locale,
      type: "website",
      images: socialImages(),
    },
    twitter: {
      card: seoConfig.twitterCard,
      title: socialTitle,
      description,
      images: [seoConfig.defaultOgImage],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

/*
  The homepage title, shared with the root layout's default.

  Services, not the credential. "Dedicated Bookkeeping & CPA Oversight,
  US-Wide" described how the work is checked rather than what the firm sells,
  and at 64 characters it was truncated in results. Under 60, and every word
  is something a prospect types.
*/
export const HOME_TITLE = `${siteConfig.name} | Outsourced Bookkeeping, Payroll & Fractional CFO`;
const HOME_SOCIAL_TITLE = `${siteConfig.legalName} | Bookkeeping, Payroll & Fractional CFO`;

export const homeMetadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: siteConfig.description,
  keywords: [...seoConfig.siteKeywords],
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_SOCIAL_TITLE,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: seoConfig.locale,
    type: "website",
    images: socialImages(),
  },
  twitter: {
    card: seoConfig.twitterCard,
    title: HOME_SOCIAL_TITLE,
    description: siteConfig.description,
    images: [seoConfig.defaultOgImage],
  },
  robots: { index: true, follow: true },
};
