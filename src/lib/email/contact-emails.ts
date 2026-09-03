import type { ContactFormValues } from "@/lib/validations/contact";
import { serviceOptions, siteConfig } from "@/lib/site-config";

/*
  The brand, in hex.

  Every colour on the site is authored in oklch, and no email client parses it —
  Outlook and most webmail drop the declaration entirely and fall back to black
  on white. These are the same tokens resolved to sRGB (`--ink`, `--primary`,
  `--accent`, `--paper`, `--muted-foreground`, `--wash-deep`), so the mail looks
  like the site rather than approximately like it.

  Tables, inline styles and a 600px measure for the same reason: this is the
  markup email clients actually support, not the markup we would write.
*/
const INK = "#041926";
const NAVY = "#00486b";
const GOLD = "#f0ac27";
const PAPER = "#f7f9fc";
const MUTED = "#4c5f6c";
const RULE = "#e0e9f0";

const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

/**
 * Anything that came from the form goes through here before it touches markup.
 *
 * The message field is 2,000 characters of arbitrary user input landing in an
 * HTML email that a person will open — an unescaped `<` is at best a mangled
 * sentence and at worst markup the sender chose. The plain-text half needs no
 * escaping, which is part of why both halves are always sent.
 */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Paragraph breaks survive; everything else is escaped first. */
function paragraphs(value: string): string {
  return value
    .split(/\n{2,}/)
    .map(
      (block) =>
        `<p style="margin:0 0 14px;font:400 15px/1.65 ${FONT};color:${INK};">${escapeHtml(
          block
        ).replace(/\n/g, "<br />")}</p>`
    )
    .join("");
}

function serviceLabel(value: string): string {
  return serviceOptions.find((option) => option.value === value)?.label ?? value;
}

function row(label: string, value: string, isLink?: "email" | "tel"): string {
  const inner =
    isLink === "email"
      ? `<a href="mailto:${escapeHtml(value)}" style="color:${NAVY};text-decoration:underline;">${escapeHtml(value)}</a>`
      : isLink === "tel"
        ? `<a href="tel:${escapeHtml(value.replace(/[^\d+]/g, ""))}" style="color:${NAVY};text-decoration:underline;">${escapeHtml(value)}</a>`
        : escapeHtml(value);

  return `<tr>
  <td style="padding:11px 0;border-bottom:1px solid ${RULE};font:600 11px/1.2 ${FONT};letter-spacing:0.09em;text-transform:uppercase;color:${MUTED};width:34%;vertical-align:top;">${escapeHtml(label)}</td>
  <td style="padding:11px 0;border-bottom:1px solid ${RULE};font:400 15px/1.5 ${FONT};color:${INK};">${inner}</td>
</tr>`;
}

/** The navy masthead and the paper sheet both emails sit on. */
function shell({
  preheader,
  eyebrow,
  heading,
  body,
}: {
  preheader: string;
  eyebrow: string;
  heading: string;
  body: string;
}): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light only" />
<title>${escapeHtml(heading)}</title></head>
<body style="margin:0;padding:0;background:${PAPER};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};padding:28px 12px;">
<tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid ${RULE};border-radius:3px;overflow:hidden;">
    <tr><td style="background:${INK};padding:26px 32px;border-bottom:3px solid ${GOLD};">
      <div style="font:600 11px/1.2 ${FONT};letter-spacing:0.14em;text-transform:uppercase;color:${GOLD};">${escapeHtml(eyebrow)}</div>
      <div style="font:600 21px/1.25 ${FONT};letter-spacing:-0.02em;color:#ffffff;margin-top:7px;">${escapeHtml(siteConfig.name)}</div>
    </td></tr>
    <tr><td style="padding:32px;">
      <h1 style="margin:0 0 18px;font:600 25px/1.2 ${FONT};letter-spacing:-0.025em;color:${INK};">${escapeHtml(heading)}</h1>
      ${body}
    </td></tr>
    <tr><td style="padding:20px 32px 26px;border-top:1px solid ${RULE};background:${PAPER};">
      <p style="margin:0;font:400 13px/1.6 ${FONT};color:${MUTED};">
        ${escapeHtml(siteConfig.legalName)}<br />
        ${escapeHtml(siteConfig.address)}<br />
        <a href="tel:${siteConfig.phone.replace(/\D/g, "")}" style="color:${NAVY};text-decoration:none;">${escapeHtml(siteConfig.phone)}</a>
        &nbsp;·&nbsp;
        <a href="mailto:${escapeHtml(siteConfig.email)}" style="color:${NAVY};text-decoration:none;">${escapeHtml(siteConfig.email)}</a>
      </p>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;
}

/* ── The lead, to the firm ──────────────────────────────────────────────── */

export function internalSubject(data: ContactFormValues): string {
  return `Consultation request — ${data.company}`;
}

export function internalText(data: ContactFormValues): string {
  return [
    `New consultation request from ${siteConfig.name}`,
    "",
    `Name:    ${data.name}`,
    `Email:   ${data.email}`,
    `Company: ${data.company}`,
    `Phone:   ${data.phone || "—"}`,
    `Service: ${serviceLabel(data.service)}`,
    "",
    "Message:",
    data.message,
    "",
    `Reply to this email to reach ${data.name} directly.`,
  ].join("\n");
}

export function internalHtml(data: ContactFormValues): string {
  return shell({
    preheader: `${data.name} at ${data.company} — ${serviceLabel(data.service)}`,
    eyebrow: "New consultation request",
    heading: data.company,
    body: `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:26px;">
  ${row("Name", data.name)}
  ${row("Email", data.email, "email")}
  ${row("Company", data.company)}
  ${row("Phone", data.phone || "—", data.phone ? "tel" : undefined)}
  ${row("Service", serviceLabel(data.service))}
</table>
<div style="font:600 11px/1.2 ${FONT};letter-spacing:0.09em;text-transform:uppercase;color:${MUTED};margin-bottom:10px;">Message</div>
<div style="background:${PAPER};border-left:3px solid ${GOLD};padding:16px 18px;">${paragraphs(data.message)}</div>
<p style="margin:24px 0 0;font:400 14px/1.6 ${FONT};color:${MUTED};">
  Reply to this email and it goes straight to ${escapeHtml(data.name)}.
</p>`,
  });
}

/* ── The receipt, to the person who wrote in ────────────────────────────── */

export function confirmationSubject(): string {
  return `We've got your message — ${siteConfig.name}`;
}

export function confirmationText(data: ContactFormValues): string {
  return [
    `Hi ${data.name.split(" ")[0]},`,
    "",
    `Thanks for getting in touch with ${siteConfig.name}. Your message is with us and a CPA will reply within one business day.`,
    "",
    "What you sent:",
    `  Company: ${data.company}`,
    `  Service: ${serviceLabel(data.service)}`,
    "",
    data.message,
    "",
    `If it is urgent, call ${siteConfig.phone} — ${siteConfig.hours}.`,
    "",
    siteConfig.legalName,
    siteConfig.address,
  ].join("\n");
}

export function confirmationHtml(data: ContactFormValues): string {
  const firstName = data.name.split(" ")[0];

  return shell({
    preheader: `Thanks — a CPA will reply within one business day.`,
    eyebrow: "Message received",
    heading: `Thanks, ${firstName}.`,
    body: `
<p style="margin:0 0 14px;font:400 15px/1.65 ${FONT};color:${INK};">
  Your message is with us. A CPA — not a sales rep — will read it and reply within one business day.
</p>
<p style="margin:0 0 26px;font:400 15px/1.65 ${FONT};color:${INK};">
  If it is urgent, call
  <a href="tel:${siteConfig.phone.replace(/\D/g, "")}" style="color:${NAVY};font-weight:600;text-decoration:underline;">${escapeHtml(siteConfig.phone)}</a>.
  We are open ${escapeHtml(siteConfig.hours)}.
</p>
<div style="font:600 11px/1.2 ${FONT};letter-spacing:0.09em;text-transform:uppercase;color:${MUTED};margin-bottom:10px;">What you sent us</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:18px;">
  ${row("Company", data.company)}
  ${row("Service", serviceLabel(data.service))}
</table>
<div style="background:${PAPER};border-left:3px solid ${GOLD};padding:16px 18px;">${paragraphs(data.message)}</div>`,
  });
}
