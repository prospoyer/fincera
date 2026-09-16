import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalEmail, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = createPageMetadata({
  path: "/disclaimer",
  title: "Disclaimer",
  description: `Content on the ${siteConfig.legalName} website is general information, not accounting, tax, legal or financial advice.`,
});

const firm = siteConfig.legalName;

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      path="/disclaimer"
      updated="September 16, 2026"
      sections={[
        {
          heading: "General information only",
          paragraphs: [
            `The information on this website is published by ${firm} for general information purposes only. While we aim to keep it accurate and current, we make no representations or warranties about its completeness, accuracy or suitability for any purpose.`,
          ],
        },
        {
          heading: "Not professional advice",
          paragraphs: [
            "Nothing on this website is accounting, tax, legal, financial or investment advice. Tax rules, deadlines and thresholds change and vary by jurisdiction. Always consult a qualified professional about your specific situation before making decisions.",
          ],
        },
        {
          heading: "No client relationship",
          paragraphs: [
            "Reading this website, using its tools, or contacting us does not create an accountant–client or any other professional relationship. That relationship exists only under a signed engagement agreement.",
          ],
        },
        {
          heading: "Tools, estimates and results",
          paragraphs: [
            "Tools, checklists and estimates on this website are illustrative and depend on the information you provide. Client reviews and examples describe individual experiences and do not guarantee similar results for your business.",
          ],
        },
        {
          heading: "External links",
          paragraphs: [
            "Links to third-party websites are provided for convenience. We do not endorse and are not responsible for their content, accuracy or availability.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            `Any reliance you place on information from this website is at your own risk. To the fullest extent permitted by law, ${firm} is not liable for any loss or damage arising from its use.`,
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            <>
              Questions about this disclaimer can be sent to{" "}
              <LegalEmail email={siteConfig.email} />.
            </>,
          ],
        },
      ]}
    />
  );
}
