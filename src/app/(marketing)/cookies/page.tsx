import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalEmail, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = createPageMetadata({
  path: "/cookies",
  title: "Cookie Policy",
  description: `How ${siteConfig.legalName} and its service providers use cookies and similar technologies, and how you can control them.`,
});

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      path="/cookies"
      updated="September 16, 2026"
      intro={`This Cookie Policy explains how ${siteConfig.legalName} uses cookies and similar technologies on our website, and the choices you have.`}
      sections={[
        {
          heading: "What cookies are",
          paragraphs: [
            "Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work, to remember preferences, and to provide information to site owners. Similar technologies include pixels, local storage and scripts.",
          ],
        },
        {
          heading: "Types of cookies we use",
          list: [
            <>
              <strong className="text-foreground">Strictly necessary</strong> —
              required for the website to function and be secure. These cannot
              be switched off.
            </>,
            <>
              <strong className="text-foreground">Functional</strong> — remember
              choices you make and enable features such as scheduling a call.
            </>,
            <>
              <strong className="text-foreground">Performance and analytics</strong>{" "}
              — help us understand how visitors use the website so we can improve
              it.
            </>,
            <>
              <strong className="text-foreground">Third-party</strong> — set by
              services we use or embed, such as scheduling tools and payment or
              analytics providers.
            </>,
          ],
        },
        {
          heading: "Third-party services",
          paragraphs: [
            "Some pages include features provided by third parties, such as our online scheduling tool. These providers may set their own cookies and collect information about your visit under their own privacy and cookie policies, which we do not control.",
          ],
        },
        {
          heading: "Managing cookies",
          paragraphs: [
            "Most browsers let you view, block or delete cookies through their settings. Blocking some cookies may affect how the website works, including booking a call. You can learn more about managing cookies in your browser's help section.",
          ],
        },
        {
          heading: "Do Not Track",
          paragraphs: [
            'Some browsers offer a "Do Not Track" setting. Because there is no common standard for how to respond to these signals, our website does not currently respond to them.',
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            'We may update this Cookie Policy from time to time. The "Last updated" date above shows when it was last changed.',
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            <>
              Questions about our use of cookies can be sent to{" "}
              <LegalEmail email={siteConfig.email} />.
            </>,
          ],
        },
      ]}
    />
  );
}
