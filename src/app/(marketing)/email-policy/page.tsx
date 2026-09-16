import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/site-shell";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

/*
  The email outreach policy.

  Written to describe what the firm actually does, not what a blocklist
  removal form would like to read. Fincera sends outreach email to businesses
  that have not contacted it first, including from fincerabooks.com, so this
  page says so. A policy claiming the domain is never used that way would be
  false, and it would be the first thing a reviewer or a recipient checked.

  Every claim here is either a practice already in place (opt-outs are added
  to an organisation-wide suppression list) or a commitment the firm has
  chosen to make (info@ is read, and reports are acted on within two business
  days). Anything stronger — every message carries a postal address and an
  unsubscribe line, say — belongs on this page only once the campaigns
  actually do it.
*/
export const metadata: Metadata = createPageMetadata({
  path: "/email-policy",
  title: "Email Outreach Policy",
  description:
    "Why Fincera Accounting may email your business, how to stop our emails for your whole organization, and how to report a message from fincerabooks.com.",
});

const mailto = `mailto:${siteConfig.email}`;
const linkClass = "text-foreground underline-offset-4 hover:underline";

export default function EmailPolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Email Outreach Policy", path: "/email-policy" },
        ]}
      />
      <div className="hero-ambient border-b border-border">      </div>

      <section className="section-pad">
        <SiteShell narrow>
          <h1 className="display-lg mt-4 font-display text-balance">
            Email Outreach Policy
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: September 16, 2026
          </p>

          <div className="prose-width mt-10 divide-y divide-border border-y border-border text-base leading-relaxed text-muted-foreground">
            <section className="py-8">
              <h2 className="font-display text-2xl text-foreground">
                Why you may hear from us
              </h2>
              <p className="mt-3">
                {siteConfig.legalName} sometimes emails businesses in the United
                States that have not contacted us before, to introduce our
                bookkeeping, accounts payable and receivable, payroll and
                fractional CFO services. These emails may come from
                fincerabooks.com, a domain {siteConfig.legalName} owns and uses
                for outreach.
              </p>
            </section>

            <section className="py-8">
              <h2 className="font-display text-2xl text-foreground">
                If you would rather not hear from us
              </h2>
              <p className="mt-3">
                Reply to the email and ask us to stop, or write to{" "}
                <a href={mailto} className={linkClass}>
                  {siteConfig.email}
                </a>
                . You and everyone else at your organization are added to a
                permanent suppression list and will not be contacted again.
              </p>
            </section>

            <section className="py-8">
              <h2 className="font-display text-2xl text-foreground">
                Reporting an email
              </h2>
              <p className="mt-3">
                If you received an email from us that you believe breaks this
                policy, or an email mentioning fincerabooks.com that we did not
                send, forward it to{" "}
                <a href={mailto} className={linkClass}>
                  {siteConfig.email}
                </a>
                . We act on every report within two business days.
              </p>
            </section>

            <section className="py-8">
              <h2 className="font-display text-2xl text-foreground">Contact</h2>
              <p className="mt-3">
                {siteConfig.legalName}, {siteConfig.address}. Phone{" "}
                <a
                  href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                  className={linkClass}
                >
                  {siteConfig.phone}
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
