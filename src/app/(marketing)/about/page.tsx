import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, Shield, Sparkles } from "lucide-react";
import { industries, siteConfig } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";
import { CtaSection } from "@/components/marketing/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Fincera Accounting combines Big-4-trained expertise with dedicated accountants and modern technology for NYC businesses and beyond.",
};

const values = [
  {
    icon: Award,
    title: "Big-4 rigor",
    body: "CPA-supervised workflows rooted in Ernst & Young discipline—applied with the agility of a dedicated partner.",
  },
  {
    icon: Shield,
    title: "Security first",
    body: "256-bit encryption, MFA, and strict access controls protect your financial data at every step.",
  },
  {
    icon: Sparkles,
    title: "Built to scale",
    body: "Systems and staffing that grow with you—from first hire to multi-entity complexity.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-20 lg:py-28">
        <div className="absolute inset-0 grid-finance opacity-30" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionLabel>About Fincera</SectionLabel>
            <h1 className="mt-4 max-w-4xl font-display text-5xl tracking-tight sm:text-6xl">
              Accounting that feels like{" "}
              <span className="headline-gradient italic">your team</span>—not a
              vendor
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Based in {siteConfig.address.split(",").slice(-2).join(",")}, we
              serve growth-minded businesses who need more than data entry. You
              get a named accountant, proactive communication, and books you
              can stake your reputation on.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl">
                Leadership you can reach
              </h2>
              <p className="mt-4 text-muted-foreground">
                Our team includes Big-4 alumni and industry specialists who
                supervise every engagement. Bookkeeping managers with 15+ years
                of US GAAP experience. AP/AR leads who&apos;ve run payroll
                across multiple states.
              </p>
              <p className="mt-4 text-muted-foreground">
                When you call, you don&apos;t get a ticket number—you get
                someone who already knows your chart of accounts.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { name: "James Walker", role: "Head of AP/AR & Payroll", note: "Ex Ernst & Young" },
                  { name: "M. Hamad, ICAEW", role: "Bookkeeping Manager", note: "15 years experience" },
                ].map((person) => (
                  <article
                    key={person.name}
                    className="rounded-3xl border border-border bg-card/50 p-6"
                  >
                    <p className="font-display text-xl">{person.name}</p>
                    <p className="mt-1 text-sm text-copper">{person.role}</p>
                    <p className="mt-3 text-xs text-muted-foreground">
                      {person.note}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-ink py-20 grain lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionLabel>What we stand for</SectionLabel>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <article className="rounded-3xl border border-border bg-background/40 p-8">
                  <value.icon className="h-6 w-6 text-copper" />
                  <h3 className="mt-4 font-display text-2xl">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {value.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionLabel>Industries</SectionLabel>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Specialized for how you operate
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            {industries.map((industry, index) => (
              <Reveal key={industry} delay={index * 0.03}>
                <span className="rounded-full border border-border bg-secondary/30 px-5 py-2.5 text-sm text-foreground/90">
                  {industry}
                </span>
              </Reveal>
            ))}
          </div>
          <Button asChild className="mt-10 rounded-full">
            <Link href="/book">
              Meet your accountant
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
