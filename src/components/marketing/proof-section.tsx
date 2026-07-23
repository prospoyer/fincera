import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { caseStudies } from "@/lib/site-config";
import {
  googleReviews,
  GOOGLE_MAPS_REVIEWS_URL,
  googleReviewStats,
} from "@/lib/google-reviews";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";

/** Google voices that are not already featured as case-study authors. */
const CASE_AUTHORS = new Set(
  caseStudies.map((study) => study.author.toLowerCase())
);

const complementaryReviews = googleReviews
  .filter((review) => !CASE_AUTHORS.has(review.author.toLowerCase()))
  .slice(0, 3);

const [featuredStudy, ...otherStudies] = caseStudies;

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, index) => (
        <Star
          key={index}
          className="h-3.5 w-3.5 fill-accent text-accent"
          aria-hidden
        />
      ))}
    </div>
  );
}

export function ProofSection() {
  return (
    <section className="section-pad" aria-labelledby="proof-heading">
      <SiteShell>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <Image
                  src="/badges/google-g.svg"
                  alt="Google"
                  width={28}
                  height={28}
                  className="h-7 w-7"
                />
                <StarRating />
                <p className="text-sm font-medium text-primary">
                  {googleReviewStats.rating}.0 · {googleReviewStats.count} Google
                  reviews
                </p>
              </div>
              <h2
                id="proof-heading"
                className="display-lg mt-4 font-display text-balance"
              >
                Proof in one place—stories and the reviews behind them
              </h2>
            </div>
            <Button asChild variant="outline" className="h-12 shrink-0 rounded-full">
              <Link href="/reviews">
                All reviews
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        {/* Quote-led featured case */}
        <Reveal className="mt-12 sm:mt-16">
          <article className="relative overflow-hidden rounded-2xl border border-border bg-card/40">
            <div className="absolute inset-y-0 left-0 hidden w-1 bg-accent sm:block" aria-hidden />
            <div className="grid gap-8 p-5 sm:gap-10 sm:p-8 lg:grid-cols-12 lg:gap-16 lg:p-14 xl:p-16">
              <div className="lg:col-span-7">
                <span className="text-sm font-medium uppercase tracking-[0.14em] text-primary">
                  {featuredStudy.industry}
                </span>
                <blockquote className="mt-5 font-display text-2xl leading-[1.15] text-balance sm:mt-6 sm:text-3xl lg:text-5xl">
                  &ldquo;{featuredStudy.quote}&rdquo;
                </blockquote>
                <footer className="mt-8 text-base text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {featuredStudy.author}
                  </span>
                  {" · "}
                  {featuredStudy.role}
                </footer>
              </div>
              <div className="flex flex-col justify-end gap-6 border-t border-border pt-6 sm:gap-8 sm:pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-foreground">
                    Problem
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {featuredStudy.problem}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-foreground">
                    Outcome
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {featuredStudy.result}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Remaining case stories — compact rows */}
        <div className="mt-4 divide-y divide-border border-b border-border sm:mt-6">
          {otherStudies.map((study, index) => (
            <Reveal key={study.industry} delay={index * 0.05}>
              <article className="grid gap-5 py-8 sm:gap-6 sm:py-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-12">
                <div className="lg:col-span-4">
                  <span className="text-sm font-medium text-primary">
                    {study.industry}
                  </span>
                  <p className="mt-3 font-display text-xl leading-snug lg:text-2xl">
                    &ldquo;{study.quote}&rdquo;
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    {study.author}
                    {study.role ? ` · ${study.role}` : null}
                  </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
                  {[
                    { label: "Problem", text: study.problem },
                    { label: "Approach", text: study.solution },
                    { label: "Outcome", text: study.result },
                  ].map((block) => (
                    <div key={block.label}>
                      <p className="text-sm font-semibold text-foreground">
                        {block.label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:text-base">
                        {block.text}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Complementary Google strip — different voices */}
        <Reveal className="mt-14 sm:mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-2xl lg:text-3xl">
                More voices on Google
              </h3>
              <p className="mt-2 max-w-xl text-base text-muted-foreground">
                Additional verified reviews—different clients than the stories
                above.
              </p>
            </div>
            <Button
              asChild
              variant="ghost"
              className="h-11 justify-start rounded-full px-0 hover:bg-transparent sm:justify-center"
            >
              <Link
                href={GOOGLE_MAPS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open on Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <StaggerChildren className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {complementaryReviews.map((item) => (
            <StaggerItem key={item.id}>
              <blockquote className="flex h-full flex-col border-t border-border pt-6">
                <StarRating />
                <p className="mt-4 flex-1 text-base leading-relaxed text-foreground/90 lg:text-lg">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <Avatar name={item.author} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.author}
                    </p>
                    {item.role ? (
                      <p className="text-xs text-muted-foreground">{item.role}</p>
                    ) : null}
                  </div>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </SiteShell>
    </section>
  );
}
