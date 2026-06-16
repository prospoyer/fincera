"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { stats } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-finance opacity-40" aria-hidden />
      <div
        className="absolute -right-32 top-20 h-[28rem] w-[28rem] rounded-full bg-copper/10 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-sage/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-16 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Badge
              variant="outline"
              className="mb-6 rounded-full border-copper/30 bg-copper/10 px-4 py-1.5 text-copper"
            >
              Big-4 expertise · NYC · Dedicated accountants
            </Badge>
          </motion.div>

          <motion.h1
            className="font-display text-balance text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-[4.5rem]"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            If you&apos;re buried in{" "}
            <span className="headline-gradient italic">bookkeeping</span>, who&apos;s
            leading the company?
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            We manage your books, AP, AR, payroll, and strategic finance—so you
            get real-time clarity and a dedicated expert in your corner, not a
            shared inbox.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <Button asChild size="lg" className="glow-copper rounded-full px-7">
              <Link href="/book">
                Book Free Consultation
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-border bg-secondary/40"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </motion.div>
        </div>

        <motion.aside
          className="relative lg:col-span-5 lg:pt-8"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="diagonal-accent relative overflow-hidden rounded-3xl border border-border bg-card/80 p-6 backdrop-blur-sm grain lg:p-8">
            <p className="font-mono-stat text-[11px] uppercase tracking-[0.2em] text-copper">
              Live financial snapshot
            </p>
            <div className="mt-6 space-y-5">
              <div className="flex items-end justify-between border-b border-border pb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Cash position</p>
                  <p className="font-mono-stat mt-1 text-3xl text-foreground">
                    $284,920
                  </p>
                </div>
                <span className="rounded-full bg-sage/15 px-2.5 py-1 font-mono-stat text-xs text-sage">
                  +12.4%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-border bg-background/50 p-4">
                  <p className="text-xs text-muted-foreground">AP due (7d)</p>
                  <p className="font-mono-stat mt-2 text-xl">$18,240</p>
                </div>
                <div className="rounded-2xl border border-border bg-background/50 p-4">
                  <p className="text-xs text-muted-foreground">AR outstanding</p>
                  <p className="font-mono-stat mt-2 text-xl">$42,680</p>
                </div>
              </div>
              <div className="rounded-2xl border border-copper/20 bg-copper/5 p-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  &ldquo;Your dedicated accountant closed March books 4 days early
                  with zero reconciliation exceptions.&rdquo;
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {stats.slice(0, 2).map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-secondary/30 px-4 py-3"
              >
                <p className="font-mono-stat text-2xl text-copper">{stat.value}</p>
                <p className="mt-1 text-xs leading-snug text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        aria-hidden
      >
        <ArrowDown className="h-5 w-5 animate-bounce text-muted-foreground" />
      </motion.div>
    </section>
  );
}
