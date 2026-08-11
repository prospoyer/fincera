import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteShell } from "@/components/marketing/site-shell";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const metadata: Metadata = createPageMetadata({
  path: "/cookies",
  title: "Cookies Policy",
  description: `How ${siteConfig.legalName} uses cookies and similar technologies on this website.`,
});

export default function CookiesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Cookies Policy", path: "/cookies" },
        ]}
      />
      <div className="hero-ambient border-b border-border">
        <SiteHeader />
      </div>

      <section className="section-pad">
      <SiteShell narrow>
        <h1 className="display-lg mt-4 font-display text-balance">
          Cookies Policy
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated: July 10, 2026
        </p>

        <div className="prose-width mt-10 divide-y divide-border border-y border-border text-base leading-relaxed text-muted-foreground">
          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              What are cookies?
            </h2>
            <p className="mt-3">
              Cookies are small text files stored on your device when you visit
              our website. They help us remember preferences and understand how
              visitors use our site.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              How we use cookies
            </h2>
            <p className="mt-3">
              We use essential cookies to operate the site, and may use analytics
              cookies to improve performance. Third-party tools such as Calendly
              may set their own cookies when you schedule a call.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">
              Your choices
            </h2>
            <p className="mt-3">
              You can control cookies through your browser settings. Disabling
              cookies may affect scheduling and form functionality.
            </p>
          </section>

          <section className="py-8">
            <h2 className="font-display text-2xl text-foreground">Contact</h2>
            <p className="mt-3">
              Questions? Email{" "}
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
