import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, Mail, MapPin, Phone, Shield } from "lucide-react";
import { contactPage, siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { Button } from "@/components/ui/button";
import { HeroListAside } from "@/components/marketing/hero-aside";
import { PageHero } from "@/components/marketing/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { CalendlyEmbed } from "@/components/marketing/calendly-embed";
import { CtaSection } from "@/components/marketing/cta-section";
import { SiteShell } from "@/components/marketing/site-shell";

export const metadata: Metadata = createPageMetadata({
  path: "/book",
  title: "Book a Free Discovery Call",
  description:
    "Book a free 30-minute discovery call with a Fincera CPA. QuickBooks bookkeeping, AP/AR, payroll, and fractional CFO for businesses across the US.",
  openGraphTitle: "Book a Free Discovery Call | Fincera",
});

export default function BookPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Book a Call", path: "/book" },
        ]}
      />
      <PageHero
        title={contactPage.title}
        description={contactPage.subtitle}
        aside={
          <HeroListAside
            label="On the call"
            meta="30 minutes"
            items={contactPage.callCovers}
            footnote="With a CPA, not a sales rep. Google Meet invite sent on booking."
          />
        }
        wideTitle
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="gold" size="cta-lg" className="w-full sm:w-auto">
            <Link href="#scheduler">
              Pick a time
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="quiet" size="cta-lg" className="w-full sm:w-auto">
            <Link href="#contact-form">Send a message instead</Link>
          </Button>
        </div>
      </PageHero>

      {/* The scheduler is the page's primary action, so it leads. The form is
          the fallback for people who would rather not book a slot. */}
      <section id="scheduler" className="surface-wash section-pad scroll-mt-24">
        <SiteShell>
          <div>
            <CalendlyEmbed url={siteConfig.calendlyUrl} />
          </div>
        </SiteShell>
      </section>

      <section className="section-pad">
        <SiteShell>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <div>
                <div>
                  <h2 className="display-md font-display">
                    {contactPage.reachTitle}
                  </h2>
                  <ul className="mt-8 space-y-5 text-base text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      {siteConfig.address}
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone className="h-5 w-5 shrink-0 text-primary" />
                      <a
                        href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                        className="min-h-11 py-2 transition hover:text-foreground"
                      >
                        {siteConfig.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail className="h-5 w-5 shrink-0 text-primary" />
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="min-h-11 break-all py-2 transition hover:text-foreground"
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

                <div className="mt-10 divide-y divide-border border-y border-border">
                  <article className="flex gap-4 py-6">
                    <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-display text-lg">Discovery call</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {contactPage.calendlyNote}
                      </p>
                    </div>
                  </article>
                  <article className="flex gap-4 py-6">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-display text-lg">Fast response</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        If you reach out directly, we aim to call you back within
                        15 minutes during business hours.
                      </p>
                    </div>
                  </article>
                  <article className="flex gap-4 py-6">
                    <Shield className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-display text-lg">
                        {contactPage.techTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {contactPage.techBody}
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7" id="contact-form">
              <div>
                <div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 xl:pl-12">
                  <h2 className="display-md font-display">
                    Send us a message instead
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
              </div>
            </div>
          </div>
        </SiteShell>
      </section>

      <CtaSection />
    </>
  );
}
