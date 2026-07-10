import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/site-shell";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.legalName}.`,
};

export default function TermsPage() {
  return (
    <section className="section-pad">
      <SiteShell narrow>
        <h1 className="display-lg font-display">Terms of Service</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated: July 10, 2026
        </p>

        <div className="prose-width mt-10 space-y-8 text-base leading-relaxed text-muted-foreground">
          <section>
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

          <section>
            <h2 className="font-display text-2xl text-foreground">
              Professional services
            </h2>
            <p className="mt-3">
              Any engagement for accounting, tax, or advisory services requires a
              separate written agreement defining scope, fees, and
              responsibilities. A consultation request does not create a
              client relationship.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-foreground">
              Limitation of liability
            </h2>
            <p className="mt-3">
              We strive to keep this website accurate and available, but we do
              not guarantee uninterrupted access. To the extent permitted by
              law, {siteConfig.legalName} is not liable for damages arising from
              use of this website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-foreground">
              Contact
            </h2>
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
  );
}
