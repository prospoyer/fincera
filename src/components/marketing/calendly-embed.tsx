"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import Link from "next/link";
import { Check, Clock, ExternalLink, UserCheck, Video } from "lucide-react";
import { contactPage, siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

const FACT_ICONS: Record<string, typeof Clock> = {
  Clock,
  Video,
  UserCheck,
};

type CalendlyEmbedProps = {
  url: string;
};

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
      }) => void;
    };
  }
}

const WIDGET_CSS =
  "https://assets.calendly.com/assets/external/widget.css";
const WIDGET_JS =
  "https://assets.calendly.com/assets/external/widget.js";

/*
  hide_event_type_details drops Calendly's own left panel. That panel repeats
  the duration and description we already state on this page, and its footer
  "Privacy Policy" link renders flush against the panel edge while its sibling
  copy is indented — a misalignment we cannot correct, because the widget is a
  cross-origin iframe and same-origin policy blocks restyling it. Hiding the
  panel removes the defect and lets us present the same facts in our own type.

  Colours are Calendly's documented embed params, sampled from the site
  palette. On plans without embed customisation Calendly ignores them and
  falls back to its defaults, which is harmless.
*/
const EMBED_PARAMS = [
  "hide_event_type_details=1",
  "hide_gdpr_banner=1",
  "background_color=ffffff",
  "text_color=071a27",
  "primary_color=00486b",
].join("&");

function ensureCalendlyCss() {
  if (document.querySelector(`link[href="${WIDGET_CSS}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = WIDGET_CSS;
  document.head.appendChild(link);
}

export function CalendlyEmbed({ url }: CalendlyEmbedProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!url) return;

    ensureCalendlyCss();

    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let timer: number | undefined;

    const mount = () => {
      if (cancelled || !window.Calendly || !hostRef.current) return;
      const el = hostRef.current;
      const shell = el.parentElement;
      // Calendly reads offsetHeight at init; keep host height in sync with shell.
      if (shell) {
        el.style.height = `${shell.clientHeight}px`;
      }
      // Calendly owns this node's children — never React-reconcile into it.
      el.innerHTML = "";
      window.Calendly.initInlineWidget({
        url: `${url}?${EMBED_PARAMS}`,
        parentElement: el,
      });
    };

    const onReady = () => {
      if (!cancelled) mount();
    };

    window.addEventListener("calendly-js-loaded", onReady);

    if (window.Calendly) {
      mount();
    } else {
      const started = Date.now();
      timer = window.setInterval(() => {
        if (window.Calendly) {
          if (timer) window.clearInterval(timer);
          mount();
        } else if (Date.now() - started > 15000) {
          if (timer) window.clearInterval(timer);
        }
      }, 50);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("calendly-js-loaded", onReady);
      if (timer) window.clearInterval(timer);
      host.innerHTML = "";
    };
  }, [url]);

  if (!url) {
    return (
      <div className="tile mx-auto max-w-3xl p-8">
        <h2 className="font-display text-2xl">Prefer to schedule live?</h2>
        <p className="mt-3 text-base text-muted-foreground">
          Use the form on this page or call{" "}
          <a
            href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {siteConfig.phone}
          </a>
          .
        </p>
        <Link
          href="#contact-form"
          className="mt-6 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Jump to the form
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div>
          <h2 className="display-md font-display">
            Schedule your books health check
          </h2>
        </div>
        <Button
          asChild
          variant="quiet"
          size="cta"
          className="w-full shrink-0 sm:w-auto"
        >
          <a href={url} target="_blank" rel="noopener noreferrer">
            Open in Calendly
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Our replacement for Calendly's hidden event-details panel. */}
        <div className="lg:col-span-4">
          <dl className="space-y-5">
            {contactPage.callFacts.map((fact) => {
              const Icon = FACT_ICONS[fact.icon] ?? Clock;
              return (
                <div key={fact.label} className="flex gap-3.5">
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-primary"
                    aria-hidden
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-display text-base">{fact.label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink/65">
                      {fact.body}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>

          <div className="rule mt-8 border-ink/15 pt-6">
            <p className="eyebrow text-ink/70">What we cover</p>
            <ul className="mt-4 space-y-2.5">
              {contactPage.callCovers.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm leading-relaxed text-ink/70"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                    strokeWidth={3}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/*
          - Explicit height (not min-height): Calendly iframes use height:100%.
          - data-auto-load="false": skip Calendly's boot scanner — it crashes
            with null.split when it finds a widget before data-url is ready.
          - No React children / no setState after init: React must not wipe the
            iframe Calendly injects into this node.
        */}
        <div className="lg:col-span-8">
          {/* Heights leave headroom for the time-slot list that replaces the
              month grid once a day is picked. */}
          <div className="calendly-shell h-[580px] w-full overflow-hidden rounded-[3px] border border-border bg-white shadow-[0_2px_4px_oklch(0.21_0.035_240/0.05),0_24px_50px_-30px_oklch(0.21_0.035_240/0.35)] sm:h-[640px] lg:h-[680px]">
            <div
              ref={hostRef}
              className="calendly-inline-widget h-full w-full min-w-[280px] sm:min-w-[320px]"
              data-auto-load="false"
            />
          </div>
        </div>
      </div>

      <Script
        src={WIDGET_JS}
        strategy="afterInteractive"
        onLoad={() => {
          window.dispatchEvent(new Event("calendly-js-loaded"));
        }}
      />
    </div>
  );
}
