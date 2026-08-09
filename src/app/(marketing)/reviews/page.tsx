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
import { HeroRatingAside } from "@/components/marketing/hero-aside";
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
        description="Every review below is sourced from our Google Business Profile. Some mention our prior name, Stellar Accounting, which is the same team and service you get today as Fincera Accounting."
        aside={
          <HeroRatingAside
            rating={googleReviewStats.rating}
            count={googleReviewStats.count}
            distribution={googleReviewStats.distribution}
          />
        }
      >
        {/* The rating itself lives in the aside; repeating it here would print
            the same figure twice in one viewport. */}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
