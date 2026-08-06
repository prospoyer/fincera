import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { founder } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function FounderSection() {
  return (
    <section className="surface-ink grain relative overflow-hidden section-pad-sm">
      <SiteShell className="relative z-2">
        <div>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="display-md max-w-2xl font-display text-primary-foreground">
                Every close is reviewed by the person whose name is on the firm.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/70 lg:text-lg">
                Your bookkeeper does the day-to-day. {founder.name} sets the
                standard it gets checked against — the same review discipline he
                ran at Ernst &amp; Young.
              </p>
            </div>

            <div className="lg:col-span-5 lg:justify-self-end">
              <div className="tile-ink flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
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
                  <p className="mt-1 text-xs text-primary-foreground/60">
                    {founder.credentials}
                  </p>
                  <Button
                    asChild
                    variant="link"
                    className="mt-3 h-auto justify-start p-0 text-sm text-primary-foreground hover:text-accent"
                  >
                    <Link href="/about">
                      Meet the team
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
