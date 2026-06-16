import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/marketing/section-label";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-copper/20 bg-gradient-to-br from-copper/15 via-card to-sage/10 p-10 grain lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-copper/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <SectionLabel>Start here</SectionLabel>
              <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
                Doesn&apos;t your firm deserve financial clarity?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Book a free consultation with a CPA. We&apos;ll assess your
                books, stack, and goals—no pressure, no surprises.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="glow-copper rounded-full px-7">
                  <Link href="/book">
                    Book Free Consultation
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full border-border bg-background/50"
                >
                  <Link href="/pricing">View pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
