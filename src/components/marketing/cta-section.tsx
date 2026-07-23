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
          <div className="grid gap-6 rounded-2xl border border-accent/25 bg-accent/10 px-4 py-8 sm:gap-10 sm:rounded-3xl sm:px-8 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-16 lg:py-20">
            <div className="lg:col-span-7">
              <h2 className="display-lg font-display text-balance">
                Tell us where the books hurt.
              </h2>
              <p className="mt-4 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg lg:text-xl">
                A free CPA discovery call covers stack, volume, and whether
                Essentials, Growth, or Executive is the right next chapter. No
                pitch deck. A clear recommendation.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:col-span-5 lg:justify-end">
              <Button
                asChild
                size="lg"
                className="glow-brand h-12 w-full rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90 sm:w-auto lg:h-14"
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
                className="h-12 w-full rounded-full border-border bg-background/40 sm:w-auto lg:h-14"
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
