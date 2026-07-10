import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/site-shell";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookies Policy",
  description: `Cookies policy for ${siteConfig.legalName}.`,
};

export default function CookiesPage() {
  return (
    <section className="section-pad">
      <SiteShell narrow>
        <h1 className="display-lg font-display">Cookies Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated: July 10, 2026
        </p>

        <div className="prose-width mt-10 space-y-8 text-base leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-display text-2xl text-foreground">
              What are cookies?
            </h2>
            <p className="mt-3">
              Cookies are small text files stored on your device when you visit
              our website. They help us remember preferences and understand how
              visitors use our site.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-foreground">
              How we use cookies
            </h2>
            <p className="mt-3">
              We use essential cookies to operate the site, and may use analytics
              cookies to improve performance. Third-party tools such as Calendly
              may set their own cookies when you schedule a call.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-foreground">
              Your choices
            </h2>
            <p className="mt-3">
              You can control cookies through your browser settings. Disabling
              cookies may affect scheduling and form functionality.
            </p>
          </section>

          <section>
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
  );
}
