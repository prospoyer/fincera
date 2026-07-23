import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stats, storyBeats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

const { hero } = storyBeats;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden" aria-label="Introduction">
      <SiteShell className="pt-6 pb-4 sm:pt-10 sm:pb-6 lg:pt-20 lg:pb-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          <div className="w-full min-w-0 lg:col-span-6">
            <p className="motion-safe-fade-up mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
              {hero.kicker}
            </p>

            <h1 className="motion-safe-fade-up font-display text-balance text-[clamp(1.75rem,4.5vw+0.5rem,3.75rem)] leading-[1.05] tracking-[-0.03em] [animation-delay:80ms]">
              {hero.title}
              <span className="mt-1 block text-muted-foreground">
                {hero.titleMuted}
              </span>
            </h1>

            <p className="motion-safe-fade-up mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground [animation-delay:160ms] lg:text-lg">
              {hero.body}
            </p>

            <div className="motion-safe-fade-up mt-6 flex w-full flex-col gap-3 [animation-delay:240ms] sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="lg"
                className="glow-brand h-12 w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto sm:px-7"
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
                className="h-12 w-full rounded-full sm:w-auto sm:px-7"
              >
                <Link href="/services">See how we work</Link>
              </Button>
            </div>

            <ul className="motion-safe-fade-up mt-6 grid gap-x-6 gap-y-3 border-t border-border pt-5 [animation-delay:280ms] sm:mt-8 sm:grid-cols-2 sm:pt-6">
              {hero.bullets.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-snug text-muted-foreground"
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

          <div className="motion-safe-fade-up relative lg:col-span-6 [animation-delay:200ms]">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border border-border lg:aspect-5/6 xl:aspect-4/5">
              <Image
                src="/images/hero.jpg"
                alt="Modern New York loft office at dusk—long conference table, floor-to-ceiling windows, and soft city lights"
                fill
                priority
                className="object-cover object-center"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-primary/85 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  What changes in week one
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-primary-foreground/90">
                  {hero.bullets.slice(0, 2).map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SiteShell>

      <div className="border-y border-border bg-muted/50">
        <SiteShell className="py-4 lg:py-6">
          <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-10">
            {stats.map((item) => (
              <div key={item.label}>
                <dt className="font-mono-stat text-xl text-primary sm:text-2xl lg:text-3xl">
                  {item.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">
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
