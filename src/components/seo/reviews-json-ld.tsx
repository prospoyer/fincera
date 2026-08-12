import { siteConfig } from "@/lib/site-config";
import { googleReviews, googleReviewStats } from "@/lib/google-reviews";
import { absoluteUrl, businessId } from "@/lib/seo/constants";
import { JsonLdScript } from "@/components/seo/json-ld-script";

/*
  Rendered on /about, where ReviewsWall shows all of them.

  The @id and url used to point at /reviews, which has been a 301 to
  /about#reviews since that route was folded into /about — structured data
  that names a redirect is one more thing for a crawler to resolve, and the
  node is meant to identify the page it is actually on.

  ratingValue and reviewCount come from googleReviewStats, which is computed
  from the array below. The visible counts on /about and on the homepage read
  from the same object, so the number in the markup cannot drift from the
  number on the page — a mismatch there is a manual-action risk.
*/
export function ReviewsJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": absoluteUrl("/about#reviews"),
    name: siteConfig.legalName,
    url: absoluteUrl("/about#reviews"),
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
