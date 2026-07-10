import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import {
  googleReviews,
  GOOGLE_MAPS_REVIEWS_URL,
  googleReviewStats,
} from "@/lib/google-reviews";
import { CtaSection } from "@/components/marketing/cta-section";
import { PageIntro } from "@/components/marketing/page-intro";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Google Reviews",
  description:
    "Read verified Google reviews for Fincera Accounting—5.0 stars from New York clients.",
  openGraph: {
    title: "Google Reviews",
    description:
      "Read verified Google reviews for Fincera Accounting—5.0 stars from New York clients.",
  },
};

export default function ReviewsPage() {
  return (
    <>
      <section className="border-b border-border section-pad pb-12 lg:pb-16">
        <SiteShell>
          <Reveal>
            <PageIntro label="Google Reviews" />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-6 w-6 fill-accent text-accent"
                  aria-hidden
                />
              ))}
              <p className="font-display text-2xl text-accent">
                {googleReviewStats.rating}.0
              </p>
              <p className="text-lg text-muted-foreground">
                · {googleReviewStats.count} verified reviews on Google
              </p>
            </div>
            <h1 className="display-xl mt-6 max-w-4xl font-display">
              What New York clients say about Fincera
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
              Every review below is sourced from our Google Business Profile.
              Some mention our prior name, Stellar Accounting—the same team and
              service you get today as Fincera Accounting.
            </p>
            <Button asChild className="mt-8 h-12 rounded-full lg:h-14" size="lg">
              <Link
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Write a review on Google
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="divide-y divide-border border-y border-border">
            {googleReviews.map((review, index) => (
              <Reveal key={review.id} delay={index * 0.02}>
                <article className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                  <div className="flex items-start gap-4 lg:col-span-4">
                    <Avatar name={review.author} size="md" />
                    <div>
                      <p className="font-display text-xl">{review.author}</p>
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
                    <p className="text-lg leading-relaxed text-foreground/90 lg:text-xl">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </blockquote>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Button asChild className="h-12 rounded-full" size="lg">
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
