import type { Metadata } from "next";
import { Calendar, Clock, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { SectionLabel } from "@/components/marketing/section-label";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Book a Call",
  description:
    "Schedule a free consultation with a Fincera CPA. We'll assess your books, software, and goals with no obligation.",
};

const highlights = [
  {
    icon: Calendar,
    title: "Free 30-minute consultation",
    body: "A CPA-led discovery call to understand your business, stack, and timeline.",
  },
  {
    icon: Clock,
    title: "Response within 24 hours",
    body: "Prefer async? Submit the form and we'll reach out by the next business day.",
  },
  {
    icon: Phone,
    title: "Or call us directly",
    body: siteConfig.phone,
  },
] as const;

export default function BookPage() {
  return (
    <>
      <section className="border-b border-border py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionLabel>Book a call</SectionLabel>
            <h1 className="mt-4 max-w-3xl font-display text-5xl tracking-tight sm:text-6xl">
              Start with a conversation—
              <span className="headline-gradient italic"> not a contract</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Tell us where you are today. We&apos;ll map what great looks like
              for your books, compliance, and growth plans.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="space-y-6">
                {highlights.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-border bg-card/40 p-6"
                  >
                    <item.icon className="h-5 w-5 text-copper" />
                    <h2 className="mt-3 font-display text-xl">{item.title}</h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.body}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8 rounded-3xl border border-dashed border-copper/30 bg-copper/5 p-6">
                <p className="font-mono-stat text-[11px] uppercase tracking-[0.2em] text-copper">
                  Calendly integration
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Embed your Calendly scheduler here in phase 2. For now, use the
                  form or call{" "}
                  <a
                    href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-[2rem] border border-border bg-card/50 p-8 lg:p-10">
                <h2 className="font-display text-2xl">Request a consultation</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  All fields marked required help us prepare for your call.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
