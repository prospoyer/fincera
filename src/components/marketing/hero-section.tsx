import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stats, storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

const { hero } = storyBeats;

export function HeroSection() {
  return (
    <section
      className="relative flex h-[calc(100svh-4rem)] max-h-[calc(100svh-4rem)] flex-col overflow-hidden lg:h-[calc(100svh-4.75rem)] lg:max-h-[calc(100svh-4.75rem)]"
      aria-label="Introduction"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Modern New York loft office at dusk—long conference table, floor-to-ceiling windows, and soft city lights"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_top,var(--background)_8%,color-mix(in_oklch,var(--background)_88%,transparent)_45%,color-mix(in_oklch,var(--background)_50%,transparent)_100%)] sm:bg-[linear-gradient(105deg,var(--background)_10%,color-mix(in_oklch,var(--background)_85%,transparent)_50%,color-mix(in_oklch,var(--background)_30%,transparent)_100%)]"
          aria-hidden
        />
      </div>

      <SiteShell className="relative flex min-h-0 flex-1 flex-col justify-end pb-5 pt-3 sm:pb-6 sm:pt-4 lg:pb-8 lg:pt-6">
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className="w-full min-w-0 lg:col-span-7">
            <p className="motion-safe-fade-up mb-2 text-xs font-medium text-accent sm:mb-3 sm:text-sm">
              {hero.kicker}
            </p>

            <h1 className="motion-safe-fade-up font-display text-balance text-[clamp(1.85rem,4.8vw,3.5rem)] leading-[1.06] tracking-[-0.03em] [animation-delay:80ms]">
              {hero.title}
              <span className="mt-1 block text-muted-foreground">
                {hero.titleMuted}
              </span>
            </h1>

            <p className="motion-safe-fade-up mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground [animation-delay:160ms] sm:mt-4 sm:text-base lg:max-w-2xl lg:text-[1.05rem] lg:leading-relaxed">
              {hero.body}
            </p>

            <div className="motion-safe-fade-up mt-5 flex w-full flex-col gap-3 [animation-delay:240ms] sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Button
                asChild
                size="lg"
                className="glow-brand h-11 w-full rounded-full bg-accent text-sm text-accent-foreground hover:bg-accent/90 sm:w-auto sm:px-7 sm:text-base"
              >
                <Link href="/book">
                  Book a free discovery call
                  <ArrowUpRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 w-full rounded-full border-border/80 bg-background/40 text-sm backdrop-blur-sm sm:w-auto sm:px-7 sm:text-base"
              >
                <Link href="/services">See how we work</Link>
              </Button>
            </div>

            <ul className="motion-safe-fade-up mt-5 space-y-2.5 border-t border-border/60 pt-4 [animation-delay:280ms] lg:hidden">
              {hero.bullets.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-xs leading-snug text-muted-foreground sm:text-sm"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="rounded-2xl border border-primary/25 bg-background/50 p-6 backdrop-blur-md xl:p-7">
              <p className="text-sm font-semibold text-primary">
                What changes in week one
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {hero.bullets.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SiteShell>

      <div className="relative shrink-0 border-t border-border/80 bg-background/90 backdrop-blur-sm">
        <SiteShell className="py-3.5 sm:py-4 lg:py-5">
          <dl className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-8">
            {stats.map((item) => (
              <div key={item.label}>
                <dt className="font-mono-stat text-lg text-accent sm:text-xl lg:text-2xl">
                  {item.value}
                </dt>
                <dd className="mt-0.5 text-[0.65rem] leading-snug text-muted-foreground sm:text-xs lg:text-sm">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </SiteShell>
      </div>
    </section>
  );
}
