import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import {
  googleReviews,
  GOOGLE_MAPS_REVIEWS_URL,
  googleReviewStats,
} from "@/lib/google-reviews";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

/**
 * Every verified Google review, as a card wall.
 *
 * Lifted out of the old /reviews route so it can live on /about, where a
 * visitor reading about the firm is already asking the question these answer.
 */
export function ReviewsWall() {
  return (
    <section id="reviews" className="section-pad scroll-mt-8">
      <SiteShell>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="display-lg font-display">
              What clients say about working with Fincera
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Every review here is sourced from our Google Business Profile.
              Some mention our prior name, Stellar Accounting, which is the
              same team and service you get today.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" aria-hidden />
              ))}
            </div>
            <p className="font-mono-stat text-xs text-muted-foreground">
              {googleReviewStats.rating.toFixed(1)} · {googleReviewStats.count}{" "}
              verified
            </p>
          </div>
        </div>

        <StaggerChildren className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {googleReviews.map((review) => (
            <StaggerItem key={review.id} className="h-full">
              <blockquote className="tile card-lift flex h-full flex-col p-6">
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" aria-hidden />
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
            </StaggerItem>
          ))}
        </StaggerChildren>

        <Button asChild variant="quiet" size="cta-lg" className="mt-12 w-full sm:w-auto">
          <Link href={GOOGLE_MAPS_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
            See them on Google Maps
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </SiteShell>
    </section>
  );
}
