import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import {
  featuredGoogleReviews,
  GOOGLE_MAPS_REVIEWS_URL,
  googleReviewStats,
} from "@/lib/google-reviews";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, index) => (
        <Star
          key={index}
          className="h-4 w-4 fill-accent text-accent"
          aria-hidden
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="border-t border-border bg-card/20 section-pad">
      <SiteShell>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Image
                  src="/badges/google-g.svg"
                  alt="Google"
                  width={32}
                  height={32}
                  className="h-8 w-8"
                />
                <StarRating />
                <p className="text-sm font-medium text-accent">
                  {googleReviewStats.rating}.0 · {googleReviewStats.count} Google
                  reviews
                </p>
              </div>
              <h2 className="display-lg mt-4 font-display">
                Discover what our customers love
              </h2>
              <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
                Verified reviews from New York businesses on Google Maps—real
                clients, real results.
              </p>
            </div>
            <Button asChild variant="outline" className="h-12 shrink-0 rounded-full">
              <Link
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read on Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <StaggerChildren className="mt-16 grid gap-12 lg:grid-cols-3 lg:gap-16">
          {featuredGoogleReviews.map((item) => (
            <StaggerItem key={item.id}>
              <blockquote className="flex h-full flex-col justify-between border-t border-accent/40 pt-8">
                <div>
                  <StarRating />
                  <p className="mt-4 text-xl leading-relaxed text-foreground/90 lg:text-2xl">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-10 flex items-center gap-4">
                  <Avatar name={item.author} size="sm" />
                  <div>
                    <p className="text-base font-medium text-accent">
                      {item.author}
                    </p>
                    {item.role ? (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.role}
                      </p>
                    ) : null}
                    <Link
                      href={GOOGLE_MAPS_REVIEWS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-primary transition hover:text-accent"
                    >
                      Google review · {item.relativeDate}
                      <ArrowUpRight className="h-3 w-3" aria-hidden />
                    </Link>
                  </div>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <Reveal className="mt-12 text-center">
          <Button asChild variant="ghost" className="rounded-full">
            <Link href="/reviews">
              View all {googleReviewStats.count} reviews
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
      </SiteShell>
    </section>
  );
}
