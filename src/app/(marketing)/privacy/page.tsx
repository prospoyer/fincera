import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteShell } from "@/components/marketing/site-shell";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const metadata: Metadata = createPageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses, and protects your personal information.`,
});

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />
      <div className="hero-ambient border-b border-border">
        <SiteHeader />
      </div>

      <section className="section-pad">
      <SiteShell narrow>
        <h1 className="display-lg mt-4 font-display text-balance">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated: July 10, 2026
        </p>

        <div className="prose-width mt-10 divide-y divide-border border-y border-border text-base leading-relaxed text-muted-foreground">
          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              Information we collect
            </h2>
            <p className="mt-3">
              When you submit our contact form, schedule a consultation, or
              engage our services, we may collect your name, email address,
              phone number, company name, service interests, and any message you
              provide.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              How we use your information
            </h2>
            <p className="mt-3">
              We use this information to respond to inquiries, provide
              accounting services, improve our website, and communicate with you
              about your engagement. We do not sell your personal information.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              Data security
            </h2>
            <p className="mt-3">
              We apply administrative, technical, and physical safeguards
              appropriate for financial services businesses, including encrypted
              transmission and access controls for client data.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">Contact</h2>
            <p className="mt-3">
              Questions about this policy? Email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-foreground underline-offset-4 hover:underline"
              >
                {siteConfig.email}
              </a>{" "}
              or write to {siteConfig.address}.
            </p>
          </section>
        </div>
      </SiteShell>
    </section>
    </>
  );
}
