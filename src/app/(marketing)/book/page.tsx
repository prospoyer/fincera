import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, Mail, MapPin, Phone, Shield } from "lucide-react";
import { contactPage, siteConfig } from "@/lib/site-config";
import { PageIntro } from "@/components/marketing/page-intro";
import { ContactForm } from "@/components/forms/contact-form";
import { CalendlyEmbed } from "@/components/marketing/calendly-embed";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a free 30-minute discovery call with a Fincera CPA in New York. Book online, call (646) 347-4827, or email info@finceraaccounting.com.",
  openGraph: {
    title: "Contact",
    description:
      "Schedule a free consultation with a Fincera CPA. Book online or reach us at info@finceraaccounting.com.",
  },
};

export default function BookPage() {
  return (
    <>
      <section className="border-b border-border section-pad pb-16 lg:pb-20">
        <SiteShell>
          <Reveal>
            <PageIntro label={contactPage.eyebrow} />
            <h1 className="display-xl mt-4 max-w-5xl font-display">
              {contactPage.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground lg:text-xl">
              {contactPage.subtitle}
            </p>
          </Reveal>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-2xl border border-border bg-card/30 p-8">
                  <h2 className="font-display text-2xl">
                    {contactPage.reachTitle}
                  </h2>
                  <ul className="mt-6 space-y-4 text-base text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      {siteConfig.address}
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <a
                        href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                        className="transition hover:text-foreground"
                      >
                        {siteConfig.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="transition hover:text-foreground"
                      >
                        {siteConfig.email}
                      </a>
                    </li>
                  </ul>
                  <p className="mt-6 text-sm text-muted-foreground">
                    {siteConfig.hoursDetail.weekdays}
                    <br />
                    {siteConfig.hoursDetail.weekend}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <article className="rounded-2xl border border-border bg-card/30 p-6">
                    <Calendar className="h-5 w-5 text-primary" />
                    <h3 className="mt-3 font-display text-lg">Discovery call</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {contactPage.calendlyNote}
                    </p>
                  </article>
                  <article className="rounded-2xl border border-border bg-card/30 p-6">
                    <Clock className="h-5 w-5 text-primary" />
                    <h3 className="mt-3 font-display text-lg">Fast response</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      If you reach out directly, we aim to call you back within
                      15 minutes during business hours.
                    </p>
                  </article>
                  <article className="rounded-2xl border border-border bg-card/30 p-6">
                    <Shield className="h-5 w-5 text-primary" />
                    <h3 className="mt-3 font-display text-lg">
                      {contactPage.techTitle}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {contactPage.techBody}
                    </p>
                  </article>
                </div>

                <div className="mt-8">
                  <CalendlyEmbed url={siteConfig.calendlyUrl} />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7" id="contact-form">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-border bg-card/40 p-8 lg:p-12">
                  <h2 className="font-display text-3xl">
                    Or send us a message
                  </h2>
                  <p className="mt-3 text-base text-muted-foreground">
                    Prefer email? We&apos;ll respond within 24 hours at{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-foreground underline-offset-4 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                  <div className="mt-10">
                    <ContactForm />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
