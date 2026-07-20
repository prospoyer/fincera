"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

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
        url: `${url}?hide_gdpr_banner=1`,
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
      <div className="rounded-2xl border border-border bg-card/30 p-8">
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
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl lg:text-3xl">
            Schedule your discovery call
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground lg:text-base">
            Pick a time that works. You&apos;ll get a Google Meet invite after
            booking.
          </p>
        </div>
        <Button
          asChild
          className="h-11 w-full shrink-0 rounded-full sm:w-auto"
          size="lg"
        >
          <a href={url} target="_blank" rel="noopener noreferrer">
            Open in Calendly
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>

      {/*
        - Explicit height (not min-height): Calendly iframes use height:100%.
        - Shorter on small screens so the scheduler doesn't dominate the viewport.
        - data-auto-load="false": skip Calendly's boot scanner — it crashes with
          null.split when it finds a widget before data-url is ready.
        - No React children / no setState after init: React must not wipe the
          iframe Calendly injects into this node.
      */}
      <div className="calendly-shell h-[min(560px,75svh)] w-full overflow-hidden rounded-2xl border border-border bg-white sm:h-[640px] lg:h-[700px]">
        <div
          ref={hostRef}
          className="calendly-inline-widget h-full min-w-[280px] w-full sm:min-w-[320px]"
          data-auto-load="false"
        />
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
