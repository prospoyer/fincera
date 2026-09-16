import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalEmail, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = createPageMetadata({
  path: "/accessibility",
  title: "Accessibility Statement",
  description: `${siteConfig.legalName} is committed to making its website accessible to everyone. How to reach us if something is hard to use.`,
});

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility Statement"
      path="/accessibility"
      updated="September 16, 2026"
      sections={[
        {
          heading: "Our commitment",
          paragraphs: [
            `${siteConfig.legalName} wants everyone, including people with disabilities, to be able to use our website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA, and we treat accessibility as an ongoing effort rather than a one-time task.`,
          ],
        },
        {
          heading: "What we do",
          list: [
            "Use clear headings, labels and page structure that work with screen readers.",
            "Support keyboard navigation and visible focus states.",
            "Provide text alternatives for meaningful images.",
            "Respect reduced-motion preferences set on your device.",
            "Review new pages and features for accessibility as we build them.",
          ],
        },
        {
          heading: "Third-party content",
          paragraphs: [
            "Some features, such as our online scheduling tool, are provided by third parties. We choose providers with accessibility in mind, but we do not control their content and it may not fully meet the same standards.",
          ],
        },
        {
          heading: "Feedback and assistance",
          paragraphs: [
            <>
              If you have difficulty using any part of our website, or need
              information in another format, please contact us at{" "}
              <LegalEmail email={siteConfig.email} /> or call {siteConfig.phone}.
              Tell us the page and the problem, and we will do our best to help
              and to fix it.
            </>,
          ],
        },
      ]}
    />
  );
}
