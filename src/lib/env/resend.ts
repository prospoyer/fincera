import { siteConfig } from "@/lib/site-config";

/*
  The sending domain is a subdomain, and that is not a detail.

  Resend will only accept a `from` address on a domain verified in the account.
  The account has exactly one — `newsletter.finceraaccounting.com` — and the
  apex `finceraaccounting.com` is not registered there at all. Sending from
  `info@finceraaccounting.com`, which is what this config used to default to,
  is rejected with a 403 before the message leaves Resend: in production that
  is a contact form that silently loses every lead.

  So the default here is the domain that actually verifies. The firm's real
  address stays as the `to` and the Reply-To, which is what a human ever sees
  or replies to — only the envelope sender has to live on the verified domain.

  If the apex is verified later (a better long-term answer, since the sender
  then matches the brand), set RESEND_DOMAIN and CONTACT_FROM_EMAIL and nothing
  else here needs to change.
*/
const DEFAULT_SENDING_DOMAIN = "newsletter.finceraaccounting.com";
const DEFAULT_FROM_MAILBOX = "notifications";

export type ResendConfig = {
  apiKey: string;
  /** Where the firm reads its leads. A real mailbox, not the sending domain. */
  to: string;
  /** The envelope sender. Must sit on `sendingDomain`. */
  from: string;
  sendingDomain: string;
};

/**
 * The bare address out of `Name <box@domain.com>`, or of a plain address.
 * Returns null if there is no `@` to split on.
 */
export function parseAddress(value: string): { mailbox: string; domain: string } | null {
  const match = value.match(/<([^>]+)>\s*$/);
  const bare = (match ? match[1] : value).trim();
  const at = bare.lastIndexOf("@");
  if (at < 1 || at === bare.length - 1) return null;
  return { mailbox: bare.slice(0, at), domain: bare.slice(at + 1).toLowerCase() };
}

export function getResendConfig(): ResendConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;

  const sendingDomain =
    process.env.RESEND_DOMAIN?.trim().toLowerCase() || DEFAULT_SENDING_DOMAIN;

  return {
    apiKey,
    to: process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email,
    from:
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      `${siteConfig.name} <${DEFAULT_FROM_MAILBOX}@${sendingDomain}>`,
    sendingDomain,
  };
}

/**
 * The one misconfiguration that cannot be caught by reading the code: a `from`
 * address on a domain Resend will not send for.
 *
 * Returns a sentence naming the problem, or null when the config is coherent.
 * Checked before the API call rather than after, because Resend's own 403 for
 * this says only "domain is not verified" without naming which domain it
 * expected — which is a genuinely hard error to act on at 6pm on a Friday.
 */
export function describeSenderMismatch(config: ResendConfig): string | null {
  const parsed = parseAddress(config.from);
  if (!parsed) {
    return `CONTACT_FROM_EMAIL ("${config.from}") is not a valid email address. Use either "box@${config.sendingDomain}" or "Name <box@${config.sendingDomain}>".`;
  }

  /*
    Exact match, not a suffix match.

    Resend verifies each domain independently — the DKIM and SPF records are
    published per domain — so `newsletter.example.com` being verified says
    nothing about `example.com` in either direction. Accepting any suffix would
    have waved through the precise misconfiguration this check exists to catch.
    If it ever turns out a subdomain is permitted, the cost of being strict is
    setting RESEND_DOMAIN exactly; the cost of being loose is silent 403s.
  */
  if (parsed.domain !== config.sendingDomain) {
    return `CONTACT_FROM_EMAIL sends from "${parsed.domain}", but the verified Resend domain is "${config.sendingDomain}". Resend rejects this with a 403 before sending. Either set CONTACT_FROM_EMAIL to a mailbox on ${config.sendingDomain}, or verify ${parsed.domain} in Resend and set RESEND_DOMAIN to match.`;
  }

  return null;
}
