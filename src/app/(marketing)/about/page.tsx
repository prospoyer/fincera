import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  Laptop,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { industries, reviewStandard, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { CtaSection } from "@/components/marketing/cta-section";
import { TrustLanesSection } from "@/components/marketing/trust-lanes-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createPageMetadata({
  path: "/about",
  title: "About",
  description:
    "A US-wide accounting firm for founders, operators and property managers: a dedicated QuickBooks ProAdvisor on your books, and a Big-4 trained CPA on every close.",
  openGraphTitle: "About Fincera Accounting",
});

const telHref = `tel:${siteConfig.phone.replace(/\D/g, "")}`;

/*
  The four values are the review standard's own pillars, not a second set
  written for this page. They are the client-approved description of how the
  engagement runs, so restating them here in different words would give the
  site two versions of its own promise.
*/
const VALUE_ICONS = [UserRound, CalendarCheck, Laptop, ShieldCheck] as const;

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      {/*
        The same navy stack the homepage opens with: hero and logo rails inside
        one wrapper, sharing a single gradient and one ruling. Built as a stack
        rather than a lone hero so the two pages open identically — and so this
        page gets the real logo rail instead of the old credentials strip,
        which rendered a row of empty list items for every mark with no file.
      */}
      <div className="navy-stack">
        <section
          className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-28"
          aria-labelledby="about-heading"
        >
        <SiteShell className="relative z-2">
          <div className="mx-auto max-w-4xl text-center">
            <h1
              id="about-heading"
              className="display-xl font-display text-balance text-white"
            >
              A Big-4 CPA and a bookkeeper who knows your vendors.
              <span className="block text-white/50">On the same file.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-[62ch] text-pretty text-base leading-relaxed text-white/70 sm:text-lg lg:text-xl">
              Most firms give you one or the other: a cheap bookkeeper with
              nobody checking the work, or a CPA who sees your books once a year
              and bills like it. Fincera exists because the useful version is
              both, every month — and because operators should stop reconciling
              on weekends.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
                <Link href="/book">
                  Free books health check
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="quiet-ink" size="cta-lg" className="w-full sm:w-auto">
                <a href={telHref}>Call {siteConfig.phone}</a>
              </Button>
            </div>
          </div>
        </SiteShell>
        </section>

        {/* Credentials and platforms — the homepage rail, same marks, same ground. */}
        <TrustLanesSection />
      </div>

      {/* ── How the firm operates ────────────────────────────────────── */}
      <section
        className="surface-wash-deep section-pad"
        aria-labelledby="values-heading"
      >
        <SiteShell>
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="values-heading" className="display-lg font-display text-balance">
              {reviewStandard.title}
            </h2>
            <p className="mx-auto mt-5 max-w-[58ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {reviewStandard.body}
            </p>
          </div>

          <ul className="mt-14 grid gap-px overflow-hidden rounded-[3px] border border-border bg-border sm:mt-20 sm:grid-cols-2">
            {reviewStandard.pillars.map((pillar, index) => {
              const Icon = VALUE_ICONS[index] ?? ShieldCheck;
              return (
                <li key={pillar.title} className="bg-card p-8 sm:p-10">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground"
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-6 text-xl text-balance sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted-foreground">
                    {pillar.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </SiteShell>
      </section>

      {/* ── The checkable facts ──────────────────────────────────────── */}
      <section className="surface-paper section-pad" aria-labelledby="firm-heading">
        <SiteShell>
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
            <div>
              <h2 id="firm-heading" className="display-md font-display text-balance">
                Every claim on this page is checkable.
              </h2>
              <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-muted-foreground">
                An address you can visit, a number that rings, a listing you can
                open, and the software your books already live in.
              </p>
            </div>

            {/*
              A definition list, not headings: these are peer details about one
              firm, and eight `h3`s would put each in the document outline as
              though it were a section of the page.
            */}
            <dl className="border-t border-border">
              <Fact term="Where we are" detail={siteConfig.address} />
              <Fact
                term="Who we work with"
                detail="Founders, operators and property managers across the United States — from solo operators and lean teams to multi-entity businesses reporting to a board or a lender."
              />
              <Fact
                term="Direct line"
                detail={
                  <>
                    <a href={telHref} className="text-primary underline-offset-4 hover:underline">
                      {siteConfig.phone}
                    </a>{" "}
                    or{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {siteConfig.email}
                    </a>{" "}
                    — you reach people who already know your chart of accounts.
                  </>
                }
              />
              <Fact
                term="Hours"
                detail={`${siteConfig.hoursDetail.weekdays} ET. ${siteConfig.hoursDetail.weekend}.`}
              />
              <Fact
                term="Experience"
                detail="A team carrying 50+ years of U.S. accounting, every bookkeeper a QuickBooks ProAdvisor, all of it reviewed under CPA oversight rooted in Ernst & Young LLP experience."
              />
              <Fact
                term="Your software"
                detail="QuickBooks Online, Xero, Wave, AppFolio, Buildium, and the banks and apps already feeding your books. We tighten what you run instead of charging you to migrate."
              />
              <Fact
                term="Your data"
                detail="256-bit encryption and multi-factor authentication, with access limited to the people working your engagement."
              />
            </dl>
          </div>
        </SiteShell>
      </section>

      {/* ── Sectors ──────────────────────────────────────────────────── */}
      <section
        className="bg-accent section-pad text-accent-foreground"
        aria-labelledby="industries-heading"
      >
        <SiteShell>
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="industries-heading" className="display-lg font-display text-balance">
              Specialised for how you operate.
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-pretty text-base leading-relaxed text-accent-foreground/80 sm:text-lg">
              Charts of accounts and close workflows matched to how these
              businesses actually earn and spend.
            </p>
          </div>

          <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-2.5 sm:mt-14 sm:gap-3">
            {industries.map((industry) => (
              <li
                key={industry}
                className="rounded-full border border-[var(--ink)]/25 bg-[var(--ink)]/[0.06] px-4 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-base"
              >
                {industry}
              </li>
            ))}
          </ul>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}

function Fact({ term, detail }: { term: string; detail: React.ReactNode }) {
  return (
    <div className="grid gap-x-10 gap-y-1.5 border-b border-border py-5 sm:grid-cols-[minmax(0,14ch)_minmax(0,1fr)] sm:py-6">
      <dt className="font-display text-base sm:text-lg">{term}</dt>
      <dd className="max-w-[64ch] text-base leading-relaxed text-muted-foreground">
        {detail}
      </dd>
    </div>
  );
}
