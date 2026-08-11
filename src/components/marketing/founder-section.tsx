import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { founder } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

/*
  The ink band between two paper sections is the page's pause, so it stays
  still: the hero headline is the page's one authored moment, and the sections
  either side of this one already reveal on scroll. Adding a third entrance
  here would make the page's motion a habit rather than a decision.
*/

/**
 * "Ex Ernst & Young · CPA · Accounting & Finance" is three separate claims
 * stored as one string. Split into marks they can be read at a glance instead
 * of parsed, and the credential line stops being 12px of run-on grey.
 */
const credentials = founder.credentials
  .split("·")
  .map((credential) => credential.trim())
  .filter(Boolean);

export function FounderSection() {
  return (
    <section
      className="surface-ink grain section-pad-sm relative overflow-hidden"
      aria-labelledby="founder-heading"
    >
      <SiteShell className="relative z-2">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <h2
              id="founder-heading"
              className="display-md max-w-2xl font-display text-balance text-primary-foreground"
            >
              Every close is reviewed by the person whose name is on the firm.
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/75 lg:text-lg">
              Your bookkeeper does the day-to-day. {founder.name} sets the
              standard it gets checked against — the same review discipline he
              ran at Ernst &amp; Young.
            </p>
          </div>

          <div className="lg:col-span-5 lg:w-full lg:max-w-sm lg:justify-self-end">
            <div className="tile-ink p-6 sm:p-7">
              <div className="flex items-center gap-4 sm:gap-5">
                <Avatar
                  name={founder.name}
                  size="md"
                  className="border-accent/40 bg-accent/15 text-lg text-accent"
                />
                <div className="min-w-0">
                  <p className="font-display text-xl text-primary-foreground">
                    {founder.name}
                  </p>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {founder.role}
                  </p>
                </div>
              </div>

              <ul className="rule-ink mt-6 flex flex-wrap gap-2 pt-5">
                {credentials.map((credential) => (
                  <li
                    key={credential}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs text-primary-foreground/80"
                  >
                    {credential}
                  </li>
                ))}
              </ul>

              {/* A 48px control rather than a 20px text link — this is the
                  only way out of the band on a phone. */}
              <Button
                asChild
                variant="quiet-ink"
                size="cta"
                className="mt-6 w-full"
              >
                <Link href="/about">
                  Meet the team
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
