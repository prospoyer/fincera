import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries, reviewStandard, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { ReviewsJsonLd } from "@/components/seo/reviews-json-ld";
import { GOOGLE_MAPS_REVIEWS_URL, googleReviewStats } from "@/lib/google-reviews";
import { HeroListAside } from "@/components/marketing/hero-aside";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { ReviewsWall } from "@/components/marketing/reviews-wall";
import { SiteShell } from "@/components/marketing/site-shell";
import { StaggerChildren, StaggerItem } from "@/components/motion/reveal";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/about",
  title: "About",
  description:
    "A US-wide accounting firm for founders, operators and property managers: a dedicated QuickBooks ProAdvisor on your books, and a Big-4 trained CPA on every close.",
  openGraphTitle: "About Fincera Accounting",
});

const telHref = `tel:${siteConfig.phone.replace(/\D/g, "")}`;

/**
 * The firm stated as checkable detail rather than adjectives.
 *
 * Every line here resolves to something already published in `site-config`
 * — the address, the hours, the review count, the oversight claim — so the
 * page can be audited against the config rather than believed. `detail` is a
 * node, not a string, because half of these facts are only useful if you can
 * act on them: a number you can dial, a listing you can open.
 */
type Fact = { term: string; detail: ReactNode };

const facts: Fact[] = [
  {
    term: "Where we are",
    detail: siteConfig.address,
  },
  {
    term: "Who we work with",
    detail:
      "Founders, operators, and property managers across the United States — from solo operators and lean teams to multi-entity businesses reporting to a board or a lender.",
  },
  {
    term: "Direct line",
    detail: (
      <>
        Call{" "}
        <a
          href={telHref}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {siteConfig.phone}
        </a>{" "}
        or email{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {siteConfig.email}
        </a>{" "}
        and you reach people who already know your chart of accounts, not a
        shared support queue.
      </>
    ),
  },
  {
    term: "Hours",
    detail: (
      <>
        {siteConfig.hoursDetail.weekdays} ET.
        <span className="mt-1 block text-muted-foreground">
          {siteConfig.hoursDetail.thursday} · {siteConfig.hoursDetail.weekend}
        </span>
      </>
    ),
  },
  {
    term: "Rated",
    detail: (
      <>
        {googleReviewStats.rating.toFixed(1)} across {googleReviewStats.count}{" "}
        verified Google reviews, published unedited.{" "}
        <Link
          href={GOOGLE_MAPS_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Read them on Google
        </Link>
        .
      </>
    ),
  },
  {
    term: "Experience",
    detail:
      "A team carrying 50+ years of U.S. accounting, every bookkeeper a QuickBooks ProAdvisor, all of it reviewed under CPA oversight rooted in Ernst & Young LLP experience.",
  },
  {
    term: "Your software",
    detail:
      "QuickBooks Online, Xero, Wave, AppFolio, Buildium, and the banks and apps already feeding your books. We tighten what you run instead of charging you to migrate.",
  },
  {
    term: "Your data",
    detail:
      "256-bit encryption and multi-factor authentication, with access limited to the people working your engagement.",
  },
];

export default function AboutPage() {
  return (
    <>
      <ReviewsJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <PageHero
        title="Clients in every state. One standard on every close."
        description="Fincera exists so operators stop reconciling on weekends. A dedicated QuickBooks ProAdvisor runs the day-to-day, a Big-4 trained CPA reviews the close, and what lands in your inbox is something you can take to a bank, a board, or a buyer without a scramble."
        aside={
          <HeroListAside
            label="Where we go deep"
            meta={`${reviewStandard.specializations.length} specialisms`}
            items={reviewStandard.specializations}
            footnote="Whatever the industry, the same CPA review runs before anything reaches you."
          />
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
            <Link href="/book">
              Free books health check
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="quiet" size="cta-lg" className="w-full sm:w-auto">
            <Link href="#reviews">Read client reviews</Link>
          </Button>
        </div>
      </PageHero>

      {/*
        The page's thesis, and the reason it is the first band rather than a
        credential further down: the claim Fincera makes is about the review
        the work is held to, so the standard states itself before anything
        else asks to be believed.
      */}
      <section
        className="surface-ink-deep grain section-pad relative overflow-hidden"
        aria-labelledby="standard-heading"
      >
        <SiteShell className="relative z-2">
          <div className="max-w-3xl">
            <h2
              id="standard-heading"
              className="display-lg font-display text-balance text-primary-foreground"
            >
              {reviewStandard.title}
            </h2>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              {reviewStandard.body}
            </p>
          </div>

          <StaggerChildren className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2">
            {reviewStandard.pillars.map((pillar) => (
              <StaggerItem key={pillar.title} className="h-full">
                <article className="tile-ink flex h-full flex-col p-6 sm:p-8">
                  <h3 className="font-display text-xl text-primary-foreground text-balance sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-primary-foreground/75">
                    {pillar.body}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </SiteShell>
      </section>

      {/*
        Facts, not adjectives. A definition list rather than headings: these
        are eight peer details about one firm, and eight `h3`s would put them
        in the document outline as if each were a section of the page.
      */}
      <section className="section-pad" aria-labelledby="firm-heading">
        <SiteShell>
          <div className="max-w-3xl">
            <h2 id="firm-heading" className="display-lg font-display text-balance">
              The firm behind the standard.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Working with businesses in every state, from a New York office.
              Every line below is checkable: an address, a number that rings, a
              rating you can open, and the software your books already live in.
            </p>
          </div>

          <dl className="mt-12 grid gap-x-10 gap-y-8 sm:mt-16 sm:grid-cols-2 lg:gap-x-16 lg:gap-y-10">
            {facts.map((fact) => (
              <div key={fact.term} className="rule pt-6">
                <dt className="eyebrow text-muted-foreground">{fact.term}</dt>
                <dd className="mt-3 text-base leading-relaxed text-foreground/85">
                  {fact.detail}
                </dd>
              </div>
            ))}
          </dl>
        </SiteShell>
      </section>

      <section className="surface-wash section-pad" aria-labelledby="industries-heading">
        <SiteShell>
          <div className="max-w-3xl">
            <h2
              id="industries-heading"
              className="display-lg font-display text-balance"
            >
              Specialized for how you operate
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
              Charts of accounts and close workflows matched to how these
              businesses actually earn and spend.
            </p>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2 sm:mt-12 sm:gap-3">
            {industries.map((industry) => (
              <li
                key={industry}
                className="rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-sm text-ink/80 sm:px-5 sm:py-2.5 sm:text-base"
              >
                {industry}
              </li>
            ))}
          </ul>
          <Button
            asChild
            variant="gold"
            size="cta-lg"
            className="mt-12 w-full sm:w-auto"
          >
            <Link href="/book">
              Free books health check
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Button>
        </SiteShell>
      </section>

      <ReviewsWall />

      <CtaSection />
    </>
  );
}
