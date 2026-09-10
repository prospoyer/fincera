import { siteConfig } from "@/lib/site-config";
import { industries, services } from "@/lib/site-config";
import { googleReviewStats } from "@/lib/google-reviews";
import { absoluteUrl, businessId, websiteId } from "@/lib/seo/constants";
import { JsonLdScript } from "@/components/seo/json-ld-script";

export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": businessId,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    /*
      What the firm does and who it does it for, stated once for machines. The
      services come from the list the footer and contact form use and the
      industries from the list the About orbit draws, so the structured data
      cannot drift from what the pages say.
    */
    knowsAbout: [...services.map((service) => service.title), ...industries],
    priceRange: "$$",
    logo: `${siteConfig.url}/brand/mark.png`,
    image: `${siteConfig.url}/images/hero.jpg`,
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
      siteConfig.social.youtube,
      siteConfig.reviewLinks.googleMaps,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "1178 Broadway, 3rd Floor #247",
      addressLocality: "New York",
      addressRegion: "NY",
      postalCode: "10001",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 40.745264,
      longitude: -73.988382,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        email: siteConfig.email,
        contactType: "customer service",
        areaServed: "US",
        availableLanguage: "English",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleReviewStats.rating,
      reviewCount: googleReviewStats.count,
      bestRating: 5,
      worstRating: 1,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        /*
          Monday to Friday, matching `siteConfig.hours`. Thursday was missing,
          so Google's structured data disagreed with the hours printed on the
          page, the footer and the book page.
        */
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Accounting Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: { "@id": businessId },
    potentialAction: {
      "@type": "CommunicateAction",
      name: "Book a free discovery call",
      target: absoluteUrl("/book"),
    },
  };

  return (
    <>
      <JsonLdScript data={localBusiness} />
      <JsonLdScript data={website} />
    </>
  );
}
