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
import { RevealMask, StaggerChildren, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";

const CASE_AUTHORS = new Set(
  caseStudies.map((study) => study.author.toLowerCase())
);

const complementaryReviews = googleReviews
  .filter((review) => !CASE_AUTHORS.has(review.author.toLowerCase()))
  .slice(0, 3);

const [featuredStudy, ...otherStudies] = caseStudies;

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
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
    <section className="surface-wash section-pad" aria-labelledby="proof-heading">
      <SiteShell>
        <div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <RevealMask>
                <h2 id="proof-heading" className="display-lg font-display">
                  Three books we took over,
                  <span className="block text-ink/60">
                    and what changed after.
                  </span>
                </h2>
              </RevealMask>
            </div>
            <div className="flex shrink-0 flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Image
                  src="/badges/google-g.svg"
                  alt="Google"
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0"
                />
                <StarRating />
                <p className="font-mono-stat text-xs text-ink/70">
                  {googleReviewStats.rating.toFixed(1)} ·{" "}
                  {googleReviewStats.count} reviews
                </p>
              </div>
              <Button asChild variant="quiet" size="cta" className="w-full sm:w-auto">
                <Link href="/reviews">
                  All reviews
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <article className="tile overflow-hidden">
            <div className="grid gap-8 p-6 sm:gap-10 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
              <div className="lg:col-span-7">
                <span className="eyebrow text-primary">
                  {featuredStudy.industry}
                </span>
                <blockquote className="mt-6 font-display text-2xl leading-[1.15] text-balance tracking-[-0.03em] sm:text-3xl lg:text-4xl">
                  &ldquo;{featuredStudy.quote}&rdquo;
                </blockquote>
                <p className="mt-8 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {featuredStudy.author}
                  </span>
                  {" · "}
                  {featuredStudy.role}
                </p>
              </div>
              <div className="rule flex flex-col gap-6 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-border lg:pt-0 lg:pl-12">
                {[
                  { label: "The problem", text: featuredStudy.problem },
                  { label: "What we built", text: featuredStudy.solution },
                  { label: "The result", text: featuredStudy.result },
                ].map((block) => (
                  <div key={block.label}>
                    <p className="eyebrow text-muted-foreground">
                      {block.label}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                      {block.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        <StaggerChildren className="mt-5 grid gap-5 lg:grid-cols-2">
          {otherStudies.map((study) => (
            <StaggerItem key={study.industry} className="h-full">
              <article className="tile flex h-full flex-col p-6 sm:p-8">
                <span className="eyebrow text-primary">{study.industry}</span>
                <p className="mt-5 font-display text-lg leading-snug text-balance sm:text-xl">
                  &ldquo;{study.quote}&rdquo;
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  {study.author}
                  {study.role ? ` · ${study.role}` : null}
                </p>
                <dl className="rule mt-6 grid flex-1 gap-4 pt-6 sm:grid-cols-3">
                  {[
                    { label: "Problem", text: study.problem },
                    { label: "Built", text: study.solution },
                    { label: "Result", text: study.result },
                  ].map((block) => (
                    <div key={block.label}>
                      <dt className="eyebrow text-muted-foreground">
                        {block.label}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-foreground/80">
                        {block.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <div className="mt-16 sm:mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="display-md font-display">
                Verified reviews on Google
              </h3>
            </div>
            <Button asChild variant="link" className="h-auto justify-start p-0 sm:justify-center">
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
        </div>

        <StaggerChildren className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {complementaryReviews.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <blockquote className="tile flex h-full flex-col p-6">
                <StarRating />
                <p className="mt-4 flex-1 text-base leading-relaxed text-foreground/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="rule mt-6 flex items-center gap-3 pt-5">
                  <Avatar name={item.author} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.author}
                    </p>
                    {item.role ? (
                      <p className="text-xs text-muted-foreground">
                        {item.role}
                      </p>
                    ) : null}
                  </div>
                </div>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </SiteShell>
    </section>
  );
}
