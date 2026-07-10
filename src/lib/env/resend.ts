import { siteConfig } from "@/lib/site-config";

export type ResendConfig = {
  apiKey: string;
  to: string;
  from: string;
  domain?: string;
};

export function getResendConfig(): ResendConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;

  return {
    apiKey,
    to: process.env.CONTACT_TO_EMAIL?.trim() ?? siteConfig.email,
    from:
      process.env.CONTACT_FROM_EMAIL?.trim() ??
      `Fincera <noreply@${process.env.RESEND_DOMAIN ?? "finceraaccounting.com"}>`,
    domain: process.env.RESEND_DOMAIN?.trim(),
  };
}

export function isResendConfigured() {
  return getResendConfig() !== null;
}
