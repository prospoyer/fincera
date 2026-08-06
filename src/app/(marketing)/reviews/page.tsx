import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { ReviewsJsonLd } from "@/components/seo/reviews-json-ld";
import {
  googleReviews,
  GOOGLE_MAPS_REVIEWS_URL,
  googleReviewStats,
} from "@/lib/google-reviews";
import { CtaSection } from "@/components/marketing/cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { SiteShell } from "@/components/marketing/site-shell";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/reviews",
  title: "Client Reviews",
  description:
    "Read verified Google reviews for Fincera Accounting—5.0 stars from bookkeeping and CFO clients across the US.",
  openGraphTitle: "5.0 Google Reviews | Fincera Accounting",
});

export default function ReviewsPage() {
  return (
    <>
      <ReviewsJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Google Reviews", path: "/reviews" },
        ]}
      />
      <PageHero
        title="What clients say about working with Fincera"
        description="Every review below is sourced from our Google Business Profile. Some mention our prior name, Stellar Accounting—the same team and service you get today as Fincera Accounting."
      >
        <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className="h-5 w-5 fill-accent text-accent sm:h-6 sm:w-6"
                aria-hidden
              />
            ))}
            <p className="figure-xl text-foreground">
              {googleReviewStats.rating}.0
            </p>
            <p className="font-mono-stat text-xs text-muted-foreground">
              · {googleReviewStats.count} verified reviews
            </p>
          </div>
          <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
            <Link
              href={GOOGLE_MAPS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Write a review on Google
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </PageHero>

      <section className="section-pad">
        <SiteShell>
          {/* Masonry-ish card wall reads far better than 15 stacked rows. */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {googleReviews.map((review) => (
              <div key={review.id} className="h-full">
                <blockquote className="tile card-lift flex h-full flex-col p-6">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-accent text-accent"
                        aria-hidden
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-foreground/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <footer className="rule mt-6 flex items-center gap-3 pt-5">
                    <Avatar name={review.author} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {review.author}
                      </p>
                      <p className="font-mono-stat text-[0.6875rem] text-muted-foreground">
                        {review.role
                          ? `${review.role} · ${review.relativeDate}`
                          : `Google · ${review.relativeDate}`}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-12">
            <Button asChild variant="quiet" size="cta-lg" className="w-full sm:w-auto">
              <Link
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                See all reviews on Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
