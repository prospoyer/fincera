import { siteConfig } from "@/lib/site-config";
import { googleReviews, googleReviewStats } from "@/lib/google-reviews";
import { absoluteUrl, businessId } from "@/lib/seo/constants";
import { JsonLdScript } from "@/components/seo/json-ld-script";

export function ReviewsJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": absoluteUrl("/reviews"),
    name: siteConfig.legalName,
    url: absoluteUrl("/reviews"),
    parentOrganization: { "@id": businessId },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleReviewStats.rating,
      reviewCount: googleReviewStats.count,
      bestRating: 5,
      worstRating: 1,
    },
    review: googleReviews.slice(0, 8).map((review) => ({
      "@type": "Review",
      author: { "@type": "Person", name: review.author },
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
      },
      reviewBody: review.quote,
    })),
  };

  return <JsonLdScript data={data} />;
}
