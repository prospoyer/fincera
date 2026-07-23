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
import { Reveal } from "@/components/motion/reveal";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/reviews",
  title: "Client Reviews",
  description:
    "Read verified Google reviews for Fincera Accounting—5.0 stars from New York bookkeeping and CFO clients.",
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
        label="Google Reviews"
        title="What New York clients say about Fincera"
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
            <p className="font-display text-xl text-primary sm:text-2xl">
              {googleReviewStats.rating}.0
            </p>
            <p className="text-sm text-muted-foreground sm:text-base">
              · {googleReviewStats.count} verified reviews
            </p>
          </div>
          <Button
            asChild
            className="h-12 w-full rounded-full sm:w-auto lg:h-14"
            size="lg"
          >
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
          <div className="divide-y divide-border border-y border-border">
            {googleReviews.map((review, index) => (
              <Reveal key={review.id} delay={index * 0.02}>
                <article className="grid gap-5 py-8 sm:gap-6 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                  <div className="flex items-start gap-4 lg:col-span-4">
                    <Avatar name={review.author} size="md" />
                    <div className="min-w-0">
                      <p className="font-display text-lg sm:text-xl">
                        {review.author}
                      </p>
                      {review.role ? (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {review.role}
                        </p>
                      ) : null}
                      <p className="mt-2 text-xs uppercase tracking-wide text-primary">
                        Google · {review.relativeDate}
                      </p>
                    </div>
                  </div>
                  <blockquote className="lg:col-span-8">
                    <div className="mb-3 flex gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-accent text-accent"
                          aria-hidden
                        />
                      ))}
                    </div>
                    <p className="text-base leading-relaxed text-foreground/90 sm:text-lg lg:text-xl">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </blockquote>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 sm:mt-12">
            <Button
              asChild
              className="h-12 w-full rounded-full sm:w-auto"
              size="lg"
            >
              <Link
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                See all reviews on Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
