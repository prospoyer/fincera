import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="section-pad">
      <SiteShell>
        <Reveal>
          <div className="grid gap-10 rounded-3xl border border-accent/25 bg-accent/10 px-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-16 lg:py-20">
            <div className="lg:col-span-7">
              <h2 className="display-lg font-display">
                Ready for financial clarity?
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground lg:text-xl">
                Book a free consultation with a CPA. We&apos;ll assess your
                books, stack, and goals—no pressure, no surprises.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
              <Button
                asChild
                size="lg"
                className="glow-brand h-12 rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90 lg:h-14"
              >
                <Link href="/book">
                  Book free consultation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-border bg-background/40 lg:h-14"
              >
                <Link href="/pricing">View pricing</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </SiteShell>
    </section>
  );
}
