import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteShell } from "@/components/marketing/site-shell";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const metadata: Metadata = createPageMetadata({
  path: "/terms",
  title: "Terms of Service",
  description: `Terms of service governing use of ${siteConfig.legalName} website and services.`,
});

export default function TermsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ]}
      />
      <div className="hero-ambient border-b border-border">
        <SiteHeader />
      </div>

      <section className="section-pad">
      <SiteShell narrow>
        <h1 className="display-lg mt-4 font-display text-balance">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated: July 10, 2026
        </p>

        <div className="prose-width mt-10 divide-y divide-border border-y border-border text-base leading-relaxed text-muted-foreground">
          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              Website use
            </h2>
            <p className="mt-3">
              This website is operated by {siteConfig.legalName}. By using this
              site, you agree to these terms. Content is provided for general
              information and does not constitute accounting, tax, or legal
              advice.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              Professional services
            </h2>
            <p className="mt-3">
              Any engagement for accounting, tax, or advisory services requires a
              separate written agreement defining scope, fees, and
              responsibilities. A consultation request does not create a client
              relationship.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              Limitation of liability
            </h2>
            <p className="mt-3">
              We strive to keep this website accurate and available, but we do
              not guarantee uninterrupted access. To the extent permitted by law,{" "}
              {siteConfig.legalName} is not liable for damages arising from use of
              this website.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">Contact</h2>
            <p className="mt-3">
              Questions about these terms? Email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-foreground underline-offset-4 hover:underline"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </SiteShell>
    </section>
    </>
  );
}
