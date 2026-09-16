import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalEmail, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = createPageMetadata({
  path: "/terms",
  title: "Terms of Service",
  description: `The terms that govern your use of the ${siteConfig.legalName} website, its content and free tools.`,
});

const firm = siteConfig.legalName;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      path="/terms"
      updated="September 16, 2026"
      intro={`These Terms of Service ("Terms") govern your use of the website operated by ${firm} ("${siteConfig.name}", "we", "us" or "our"). By using the website, you agree to these Terms. If you do not agree, please do not use the website.`}
      sections={[
        {
          heading: "Use of the website",
          paragraphs: [
            "You may use the website for lawful purposes and in accordance with these Terms. You agree not to:",
          ],
          list: [
            "Use the website in any way that breaks applicable laws or regulations.",
            "Attempt to gain unauthorized access to the website, its servers or any connected systems.",
            "Interfere with the website's operation, including by introducing malicious code or overloading it.",
            "Copy, scrape or reproduce content for commercial purposes without our written permission.",
          ],
        },
        {
          heading: "No professional advice",
          paragraphs: [
            "Content on the website, including articles and blog posts, is provided for general information only. It is not accounting, tax, legal or financial advice and should not be relied on as such. You should obtain advice specific to your circumstances before acting on any information.",
          ],
        },
        {
          heading: "No client relationship",
          paragraphs: [
            "Using the website, submitting a form, booking a call or contacting us does not create a client relationship. A client relationship begins only when both parties sign a written engagement agreement setting out the scope of services, fees and responsibilities.",
          ],
        },
        {
          heading: "Free tools and estimates",
          paragraphs: [
            "Any tools, checklists, calculators or scoping questionnaires on the website provide general estimates based on the information you enter. Results are not quotes, professional opinions or guarantees.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            `The website and its content, including text, graphics, logos and design, are owned by or licensed to ${firm} and are protected by intellectual property laws. You may view and print content for your personal, non-commercial use. Any other use requires our prior written consent.`,
          ],
        },
        {
          heading: "Third-party links and services",
          paragraphs: [
            "The website may link to or embed third-party websites and services. We do not control and are not responsible for their content, policies or practices, and your use of them is at your own risk.",
          ],
        },
        {
          heading: "Disclaimer of warranties",
          paragraphs: [
            'The website and its content are provided "as is" and "as available", without warranties of any kind, express or implied. We do not warrant that the website will be uninterrupted, error-free or free of harmful components.',
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            `To the fullest extent permitted by law, ${firm} and its owners, employees and agents will not be liable for any indirect, incidental, special, consequential or punitive damages, or any loss of profits, data or business, arising from your use of or inability to use the website.`,
          ],
        },
        {
          heading: "Indemnification",
          paragraphs: [
            `You agree to indemnify and hold harmless ${firm} from any claims, damages, losses and expenses arising from your breach of these Terms or your misuse of the website.`,
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These Terms are governed by the laws of the State of New York, without regard to its conflict of law rules. Any dispute relating to these Terms or the website will be brought in the state or federal courts located in New York County, New York.",
          ],
        },
        {
          heading: "Changes to these Terms",
          paragraphs: [
            'We may update these Terms from time to time. The "Last updated" date above shows when they were last changed. Continued use of the website after an update means you accept the revised Terms.',
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            <>
              Questions about these Terms can be sent to{" "}
              <LegalEmail email={siteConfig.email} /> or by mail to {firm},{" "}
              {siteConfig.address}.
            </>,
          ],
        },
      ]}
    />
  );
}
