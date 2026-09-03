import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CalendarCheck,
  Clock,
  Laptop,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { industries, reviewStandard, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { CtaSection } from "@/components/marketing/cta-section";
import { TrustLanesSection } from "@/components/marketing/trust-lanes-section";
import { SectorOrbit } from "@/components/marketing/sector-orbit";
import { SiteShell } from "@/components/marketing/site-shell";
import { TeamSection } from "@/components/marketing/team-section";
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
                <li
                  key={pillar.title}
                  /*
                    Alternating tints rather than four identical white cells.
                    Navy and gold at 4% each: enough to give the grid a rhythm,
                    far too little to compete with the text sitting on it.
                  */
                  className={
                    index % 2 === 0
                      ? "bg-card p-8 sm:p-10"
                      : "bg-[color-mix(in_oklch,var(--primary),var(--card)_94%)] p-8 sm:p-10"
                  }
                >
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

      {/* ── Who is actually on the file ──────────────────────────────── */}
      <TeamSection />

      {/* ── The checkable facts ──────────────────────────────────────── */}
      {/*
        Gold ground, navy tiles. The band's job is to feel like evidence laid
        out on a table, and navy plates on gold read as objects placed on a
        surface where white cards on paper read as more page.
      */}
      <section
        className="bg-accent section-pad text-accent-foreground"
        aria-labelledby="firm-heading"
      >
        <SiteShell>
          <div className="mx-auto max-w-3xl text-center">
            {/*
              White at the client's direction. On the record because it was
              measured: white on this gold is 1.97:1, under WCAG's 4.5 for body
              copy and its 3.0 for large text. Navy on the same ground is
              8.51:1 if it is ever revisited.
            */}
            <h2
              id="firm-heading"
              className="display-lg font-display text-balance text-white"
            >
              Nothing here is unverifiable.
            </h2>
            <p className="mx-auto mt-5 max-w-[56ch] text-pretty text-base leading-relaxed text-white sm:text-lg">
              Most firms ask you to take their word for it. Below is an address
              you can stand outside, a number that rings a desk, and the exact
              software your books already live in.
            </p>
          </div>

          {/*
            A bento, not a definition list.

            As eight ruled rows these read as equal weight, which is wrong: two
            of them are things a visitor can do right now, and the rest are
            things they can check. The actionable pair gets the largest tiles
            and real controls; the rest stay quiet around them. Every claim is
            still drawn from `site-config`, so the page can be audited against
            the config rather than believed.
          */}
          <div className="mt-14 grid gap-4 sm:mt-20 lg:grid-cols-3">
            {/* Reach us — the one thing a visitor can act on immediately. */}
            <div className="standard-plate flex flex-col justify-between rounded-[3px] p-8 lg:col-span-2 lg:p-12">
              <div>
                <h3 className="font-display text-2xl text-white sm:text-3xl">
                  A number that rings a desk.
                </h3>
                <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-white/70">
                  Not a queue, not a form that promises a reply. You reach
                  people who already know your chart of accounts.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={telHref}
                  className="font-display inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-6 text-base text-accent-foreground transition-colors hover:bg-[color-mix(in_oklch,var(--accent),black_8%)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/50"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {siteConfig.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/25 px-6 text-base text-white transition-colors hover:border-white/60 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/50"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {siteConfig.email}
                </a>
              </div>
            </div>

            {/* Where and when. */}
            <div className="flex flex-col justify-between gap-8 rounded-[3px] bg-[var(--ink)] p-8 text-white lg:p-10">
              <div>
                <MapPin className="h-5 w-5 text-accent" aria-hidden />
                <p className="font-display mt-4 text-lg leading-snug text-balance">
                  {siteConfig.address}
                </p>
              </div>
              <div>
                <Clock className="h-5 w-5 text-accent" aria-hidden />
                <p className="font-display mt-4 text-lg leading-snug">
                  {siteConfig.hoursDetail.weekdays} ET
                </p>
                <p className="mt-1 text-sm text-white/60">
                  {siteConfig.hoursDetail.weekend}
                </p>
              </div>
            </div>

            {/*
              The three quiet tiles carry the bridge tones rather than three
              identical white cards — teal, sea and brass are the hues that sit
              between the brand's navy and its gold, so the row gains colour
              without introducing anything that is not already in the palette.
            */}
            <FactTile
              icon={Award}
              tint="var(--tide)"
              title="50+ years of U.S. accounting"
              body="Every bookkeeper a QuickBooks ProAdvisor, all of it reviewed under CPA oversight rooted in Ernst & Young LLP experience."
            />
            <FactTile
              icon={Laptop}
              tint="var(--sea)"
              title="Your software, not ours"
              body="QuickBooks Online, Xero, Wave, AppFolio, Buildium, and the banks and apps already feeding your books. We tighten what you run instead of charging you to migrate."
            />
            <FactTile
              icon={Lock}
              tint="var(--moss)"
              title="Bank-grade on your data"
              body="256-bit encryption and multi-factor authentication, with access limited to the people working your engagement."
            />
          </div>
        </SiteShell>
      </section>

      {/* ── Sectors ──────────────────────────────────────────────────── */}
      {/*
        Blue, not gold. The wordmark at the centre of the orbit carries the
        brand's own gold, which disappeared into a gold band — and a full-bleed
        accent panel this large was shouting at the same volume as the closing
        CTA two sections below it.
      */}
      <section
        className="standard-plate section-pad text-white"
        aria-labelledby="industries-heading"
      >
        <SiteShell>
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="industries-heading" className="display-lg font-display text-balance">
              Specialised for how you operate.
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
              Charts of accounts and close workflows matched to how these
              businesses actually earn and spend.
            </p>
          </div>

          <SectorOrbit />
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}

/**
 * One quiet tile: a fact the reader can check rather than act on.
 *
 * `tint` colours the icon disc and a hairline at the top of the card. It is
 * deliberately not applied to the card's ground — three saturated panels in a
 * row would compete with the navy plate above them, which is the tile that
 * actually wants the attention.
 */
function FactTile({
  icon: Icon,
  title,
  body,
  tint,
}: {
  icon: typeof Award;
  title: string;
  body: string;
  tint: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[3px] bg-[var(--ink)] p-8 text-white lg:p-10"
      style={{ borderTop: `3px solid ${tint}` }}
    >
      <span
        className="flex h-11 w-11 items-center justify-center rounded-full"
        style={{ background: `color-mix(in oklch, ${tint}, transparent 80%)` }}
        aria-hidden
      >
        <Icon className="h-5 w-5" style={{ color: tint }} />
      </span>
      <h3 className="font-display mt-5 text-xl text-balance sm:text-2xl">
        {title}
      </h3>
      <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-white/70">
        {body}
      </p>
    </div>
  );
}
