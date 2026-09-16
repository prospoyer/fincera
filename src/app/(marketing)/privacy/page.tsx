import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalEmail, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = createPageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses, shares and protects personal information, and the choices available to you.`,
});

const firm = siteConfig.legalName;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="September 16, 2026"
      intro={`${firm} ("${siteConfig.name}", "we", "us" or "our") respects your privacy. This Privacy Policy explains how we collect, use, share and protect personal information when you visit our website, contact us, or use our services.`}
      sections={[
        {
          heading: "Information we collect",
          paragraphs: [
            "Information you provide to us. When you fill in a form, book a call, email or phone us, or become a client, we may collect your name, email address, phone number, company name, job title, the services you are interested in, and any other information you choose to share.",
            "Client information. When we provide bookkeeping, payroll, accounting or advisory services, we process the financial and business records you give us access to, which may include information about your employees, contractors, vendors and customers.",
            "Information collected automatically. When you visit our website, we and our service providers may collect technical information such as your IP address, browser type, device information, pages viewed and referring website, using cookies and similar technologies.",
            "Information from other sources. We may receive business contact information from publicly available sources, business data providers, referral partners and professional networking platforms.",
          ],
        },
        {
          heading: "How we use information",
          list: [
            "To respond to enquiries and schedule consultations.",
            "To provide, manage and improve our services.",
            "To communicate with you about your engagement, including invoices and service updates.",
            "To send information about our services that may interest your business, which you can opt out of at any time.",
            "To operate, secure and improve our website.",
            "To comply with legal, tax, accounting and regulatory obligations.",
            "To protect our rights, prevent fraud and enforce our agreements.",
          ],
        },
        {
          heading: "How we share information",
          paragraphs: [
            "We do not sell your personal information. We may share information with:",
          ],
          list: [
            "Service providers who help us operate our business, such as hosting, email delivery, scheduling, accounting software and communication tools, who may use it only to provide services to us.",
            "Professional advisers such as lawyers, auditors and insurers.",
            "Government authorities, regulators or others when required by law, or to protect our rights, safety or property.",
            "A successor or acquirer in connection with a merger, acquisition or sale of assets.",
            "Anyone else with your consent or at your direction.",
          ],
        },
        {
          heading: "Data retention",
          paragraphs: [
            "We keep personal information for as long as needed for the purposes described in this policy, including to meet legal, tax, accounting and reporting requirements. Client records may be kept for the period required by applicable professional and legal obligations. When information is no longer needed, we delete or anonymize it.",
          ],
        },
        {
          heading: "Data security",
          paragraphs: [
            "We use reasonable administrative, technical and physical safeguards to protect personal information, including encryption in transit and access controls. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
          ],
        },
        {
          heading: "Your choices and rights",
          paragraphs: [
            "Depending on where you live, you may have the right to request access to, correction of, or deletion of your personal information, to receive a copy of it, or to object to or limit certain processing. Residents of certain US states, including California, may have additional rights under state privacy laws.",
            <>
              You can opt out of marketing emails at any time by replying to the
              email or contacting us at <LegalEmail email={siteConfig.email} />.
              To make any other request, email us with enough detail for us to
              verify your identity. We will not discriminate against you for
              exercising your rights.
            </>,
          ],
        },
        {
          heading: "Children's privacy",
          paragraphs: [
            "Our website and services are intended for businesses and are not directed to children under 16. We do not knowingly collect personal information from children.",
          ],
        },
        {
          heading: "Third-party links",
          paragraphs: [
            "Our website may link to or embed third-party websites and tools. Their privacy practices are governed by their own policies, and we are not responsible for them.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            'We may update this Privacy Policy from time to time. The "Last updated" date above shows when it was last changed. Continued use of our website after an update means you accept the revised policy.',
          ],
        },
        {
          heading: "Contact us",
          paragraphs: [
            <>
              Questions or requests about this policy can be sent to{" "}
              <LegalEmail email={siteConfig.email} />, by phone at{" "}
              {siteConfig.phone}, or by mail to {firm}, {siteConfig.address}.
            </>,
          ],
        },
      ]}
    />
  );
}
