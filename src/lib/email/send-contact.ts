import type { ContactFormValues } from "@/lib/validations/contact";
import { getResendConfig } from "@/lib/env/resend";
import { siteConfig, serviceOptions } from "@/lib/site-config";

function serviceLabel(value: string) {
  return serviceOptions.find((o) => o.value === value)?.label ?? value;
}

export async function sendContactEmail(data: ContactFormValues) {
  const resend = getResendConfig();

  const body = [
    `New consultation request from ${siteConfig.name}`,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company}`,
    `Phone: ${data.phone || "—"}`,
    `Service: ${serviceLabel(data.service)}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  if (!resend) {
    if (process.env.NODE_ENV === "development") {
      console.info("[contact:dev] Submission received (Resend not configured yet):");
      console.info(body);
      return { mode: "dev" as const };
    }
    throw new Error(
      "Email delivery is not configured. Add RESEND_API_KEY to .env.local and verify your sending domain in Resend."
    );
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resend.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: resend.from,
      to: [resend.to],
      reply_to: data.email,
      subject: `Consultation request — ${data.company}`,
      text: body,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Resend API error: ${error}`);
  }

  return { mode: "email" as const };
}
