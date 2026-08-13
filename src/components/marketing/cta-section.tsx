import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

import { Button } from "@/components/ui/button";

/**
 * What the call gives you. Deliberately three facts, none of which the
 * paragraph above also states — the paragraph handles the reader's worry
 * about the state of their books, this handles the mechanics.
 */
const assurances = [
  "30 minutes with a CPA, not a sales rep",
  "A written scope and a flat monthly number",
  "No obligation, and no follow-up sequence",
];

/**
 * Closing band on every marketing page.
 *
 * The heading used to read "Find out what shape your books are actually in",
 * which is the books health check tool's tagline verbatim — on the homepage
 * the same sentence appeared twice, once as a tool label and once as the
 * closing statement. This one answers the last FAQ instead ("what if my books
 * are a mess?") and does not compete with the tools band above it.
 *
 * No entrance of its own — ten bands sharing one identical wipe read as a
 * tic rather than a decision.
 */
export function CtaSection() {
  return (
    /*
      The page closes on gold.

      Every band before this is navy or paper with gold used as an accent, so
      the one surface where the accent takes the whole page is the last thing
      the reader sees and the moment they are asked to act. It also breaks a
      run of three dark bands — FAQ, reviews and this — that had begun to read
      as one long dark tail.

      Centred, because a closing ask has nothing to sit beside: the two-column
      arrangement put a checklist next to the request and split the attention
      the request needed.
    */
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-accent section-pad text-accent-foreground"
    >
      <SiteShell className="relative z-2">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="cta-heading"
            className="display-lg font-display text-balance text-accent-foreground"
          >
            Bring us the books you have.
            <span className="block text-accent-foreground/60">
              Not the ones you meant to keep.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-[58ch] text-pretty text-base leading-relaxed text-accent-foreground/80 sm:text-lg">
            Behind on reconciliations, mid-migration, or three years deep in a
            spreadsheet — the first call is the same either way. Show us what
            you have and you leave knowing what it would take to get current.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button
              asChild
              size="cta-lg"
              className="w-full rounded-full bg-[var(--ink)] font-semibold text-white shadow-[0_2px_4px_oklch(0.21_0.035_240/0.18),0_18px_38px_-20px_oklch(0.21_0.035_240/0.7)] hover:bg-[color-mix(in_oklch,var(--ink),white_10%)] sm:w-auto"
            >
              <Link href="/book">
                Book the free check
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="cta-lg"
              variant="ghost"
              className="w-full rounded-full border border-[var(--ink)]/30 text-accent-foreground hover:bg-[var(--ink)]/8 sm:w-auto"
            >
              <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                Call {siteConfig.phone}
              </a>
            </Button>
          </div>

          {/*
            The three facts run as one line under the buttons rather than as a
            panel beside them: they qualify the ask, so they belong under it,
            and a boxed list next to a request competes with the request.
          */}
          <ul
            aria-label="What the call includes"
            className="mt-9 flex flex-col items-center justify-center gap-x-7 gap-y-3 sm:flex-row sm:flex-wrap"
          >
            {assurances.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm text-accent-foreground/85"
              >
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--ink)]"
                  aria-hidden
                >
                  <Check className="h-2.5 w-2.5 text-accent" strokeWidth={3.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/*
            Opening hours belong next to the phone number rather than three
            sections away in the FAQ — a caller should not have to ring to
            find out when someone is there.
          */}
          <p className="mt-8 text-sm text-accent-foreground/65">
            {siteConfig.hours}
          </p>
        </div>
      </SiteShell>
    </section>
  );
}
