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
 * No entrance of its own. Section headings do not animate here — ten bands
 * sharing one wipe is the identical-entrance problem `docs/DESIGN.md` names.
 */
export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="surface-ink-deep grain relative overflow-hidden section-pad"
    >
      <SiteShell className="relative z-2">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <h2
              id="cta-heading"
              className="display-lg font-display text-balance text-primary-foreground"
            >
              Bring us the books you have.
              <span className="block text-primary-foreground/55">
                Not the ones you meant to keep.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
              Behind on reconciliations, mid-migration, or three years deep in a
              spreadsheet — the first call is the same either way. Show us what
              you have and you leave knowing what it would take to get current.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                variant="gold"
                size="cta-lg"
                className="w-full sm:w-auto"
              >
                <Link href="/book">
                  Book the free check
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="quiet-ink"
                size="cta-lg"
                className="w-full sm:w-auto"
              >
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
                  Call {siteConfig.phone}
                </a>
              </Button>
            </div>

            {/*
              Opening hours belong next to the phone number, not three sections
              away in the FAQ — the site closes on Thursdays and a caller
              should not have to find that out by ringing.
            */}
            <p className="mt-4 text-sm text-primary-foreground/60">
              {siteConfig.hours}
            </p>
          </div>

          <ul
            aria-label="What the call includes"
            className="tile-ink flex flex-col gap-5 p-6 sm:p-7 lg:col-span-5 lg:p-8"
          >
            {assurances.map((item) => (
              <li
                key={item}
                className="flex gap-3.5 text-sm leading-relaxed text-primary-foreground/85 sm:text-base"
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent"
                  aria-hidden
                >
                  <Check
                    className="h-3 w-3 text-accent-foreground"
                    strokeWidth={3}
                  />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </SiteShell>
    </section>
  );
}
