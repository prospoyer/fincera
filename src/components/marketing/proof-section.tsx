import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { caseStudies } from "@/lib/site-config";
import { googleReviewStats } from "@/lib/google-reviews";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

/*
  This section used to end with three Google review cards — same reviews, same
  tile, same avatar, same star row as the full wall on /about#reviews. One of
  the two was wrong, and it was this one: the wall is the canonical place a
  reader goes for "what does everyone say", and the homepage already links to
  it twice from the header of this section. What the wall cannot show is what
  actually changed, so the homepage keeps the case studies and nothing else.
*/

const COUNT_WORDS = [
  "No",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
] as const;

/** Spelled from the data, so the heading cannot outlive the third case study. */
const studyCount =
  COUNT_WORDS[caseStudies.length] ?? String(caseStudies.length);

const [featuredStudy, ...otherStudies] = caseStudies;

type CaseStudy = (typeof caseStudies)[number];

/** The same three questions, asked in the same order, for every study. */
function outcomes(study: CaseStudy) {
  return [
    { label: "The problem", text: study.problem },
    { label: "What we built", text: study.solution },
    { label: "The result", text: study.result },
  ];
}

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <span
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
    </span>
  );
}

export function ProofSection() {
  return (
    <section className="surface-wash section-pad" aria-labelledby="proof-heading">
      <SiteShell>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <h2 id="proof-heading" className="display-lg font-display">
              {studyCount} books we took over,
              <span className="block text-ink/60">
                and what changed after.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink/70 lg:text-lg">
              The same three questions each time: what was breaking, what we
              built, and what the operator got back. Every quote is the
              client&rsquo;s own words from our Google profile.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-4">
            <p className="flex flex-wrap items-center gap-3">
              <Image
                src="/badges/google-g.svg"
                alt="Google"
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <StarRating />
              <span className="font-mono-stat text-xs text-ink/70">
                {googleReviewStats.rating.toFixed(1)} · {googleReviewStats.count}{" "}
                reviews
              </span>
            </p>
            <Button asChild variant="quiet" size="cta" className="w-full sm:w-auto">
              <Link href="/about#reviews">
                Read all {googleReviewStats.count} reviews
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <ul className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-2">
          <li className="lg:col-span-2">
            <Reveal>
              <article className="tile">
                <div className="grid gap-8 p-6 sm:gap-10 sm:p-10 lg:grid-cols-12 lg:gap-12 xl:gap-14 xl:p-14">
                  <div className="lg:col-span-7">
                    <h3 className="eyebrow text-primary">
                      {featuredStudy.industry}
                    </h3>
                    <blockquote className="mt-6">
                      <p className="font-display text-xl leading-[1.15] tracking-[-0.03em] text-balance sm:text-2xl md:text-3xl xl:text-4xl">
                        &ldquo;{featuredStudy.quote}&rdquo;
                      </p>
                      <footer className="mt-8 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">
                          {featuredStudy.author}
                        </span>
                        {" · "}
                        {featuredStudy.role}
                      </footer>
                    </blockquote>
                  </div>

                  <dl className="rule flex flex-col gap-6 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-border lg:pt-0 lg:pl-10 xl:pl-12">
                    {outcomes(featuredStudy).map((block) => (
                      <div key={block.label}>
                        <dt className="eyebrow text-muted-foreground">
                          {block.label}
                        </dt>
                        <dd className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                          {block.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          </li>

          {otherStudies.map((study, index) => (
            <li key={study.industry} className="h-full">
              <Reveal className="h-full" delay={0.07 * (index + 1)}>
                <article className="tile flex h-full flex-col p-6 sm:p-8">
                  <div className="flex-1">
                    <h3 className="eyebrow text-primary">{study.industry}</h3>
                    <blockquote className="mt-5">
                      <p className="font-display text-lg leading-snug text-balance sm:text-xl">
                        &ldquo;{study.quote}&rdquo;
                      </p>
                      <footer className="mt-4 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">
                          {study.author}
                        </span>
                        {study.role ? ` · ${study.role}` : null}
                      </footer>
                    </blockquote>
                  </div>

                  {/*
                    Stacked, not three sub-columns: at 1024 a half-width card
                    split three ways gave each block roughly 26 characters a
                    line, which is a column of hyphens rather than a sentence.
                  */}
                  <dl className="rule mt-8 grid gap-5 pt-6">
                    {outcomes(study).map((block) => (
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
              </Reveal>
            </li>
          ))}
        </ul>
      </SiteShell>
    </section>
  );
}
