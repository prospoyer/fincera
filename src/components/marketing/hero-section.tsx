import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stats } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

const heroBullets = [
  "Big-4 supervised quality control",
  "Industry-specific chart of accounts",
  "Response in under 24 hours",
] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Modern office workspace with glass walls and natural light"
          fill
          priority
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1920px"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/55 sm:via-background/80 lg:bg-gradient-to-r lg:from-background lg:from-20% lg:via-background/88 lg:to-background/35"
          aria-hidden
        />
      </div>

      <SiteShell className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-6 pt-24 sm:min-h-[calc(100svh-4.5rem)] sm:pb-8 sm:pt-28 lg:min-h-screen lg:pb-0 lg:pt-32">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="w-full min-w-0 lg:col-span-8 xl:col-span-7">
            <p className="motion-safe-fade-up mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent sm:mb-6 sm:text-sm sm:tracking-[0.2em]">
              Big-4 expertise · New York · Dedicated accountants
            </p>

            <h1 className="display-xl motion-safe-fade-up font-display [animation-delay:80ms]">
              We manage your accounting.
              <span className="block text-muted-foreground">
                You focus on growth.
              </span>
            </h1>

            <p className="motion-safe-fade-up mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground [animation-delay:160ms] sm:mt-8 sm:text-lg lg:max-w-4xl lg:text-2xl lg:leading-relaxed">
              We simplify accounting for you, turning chaos into clarity so you
              can scale confidently—with expert-backed solutions and cutting-edge
              technology.
            </p>

            <div className="motion-safe-fade-up mt-8 flex w-full flex-col gap-3 [animation-delay:240ms] sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button
                asChild
                size="lg"
                className="glow-brand h-12 w-full rounded-full bg-accent text-base text-accent-foreground hover:bg-accent/90 sm:w-auto sm:px-8 lg:h-14 lg:px-10 lg:text-lg"
              >
                <Link href="/book">
                  Book free consultation
                  <ArrowUpRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 w-full rounded-full border-border/80 bg-background/40 text-base backdrop-blur-sm sm:w-auto sm:px-8 lg:h-14 lg:px-10 lg:text-lg"
              >
                <Link href="/services">Explore services</Link>
              </Button>
            </div>

            <div className="mt-8 rounded-2xl border border-primary/25 bg-background/60 p-6 backdrop-blur-md lg:hidden">
              <p className="text-sm font-semibold text-primary">
                Your dedicated accountant
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {heroBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:block xl:col-span-5">
            <div className="rounded-2xl border border-primary/25 bg-background/50 p-8 backdrop-blur-md">
              <p className="text-sm font-semibold text-primary">
                Your dedicated accountant
              </p>
              <p className="mt-4 font-display text-2xl leading-snug">
                One named expert who knows your books—not a rotating support
                queue.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                {heroBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SiteShell>

      <div className="relative mt-10 w-full border-y border-border/80 bg-background/85 backdrop-blur-sm sm:mt-14 lg:mt-20">
        <SiteShell className="py-6 sm:py-8 lg:py-10">
          <dl className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 lg:gap-12">
            {stats.map((item) => (
              <div key={item.label}>
                <dt className="font-mono-stat text-2xl text-accent sm:text-3xl lg:text-4xl xl:text-5xl">
                  {item.value}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground sm:mt-2 sm:text-sm lg:text-base">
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
