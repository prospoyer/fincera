"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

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

export function CalendlyEmbed({ url }: CalendlyEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!url || !containerRef.current) return;

    const parentElement = containerRef.current;

    function initWidget() {
      if (!window.Calendly || !parentElement) return;
      parentElement.innerHTML = "";
      window.Calendly.initInlineWidget({ url, parentElement });
    }

    const existingScript = document.querySelector(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]'
    );

    if (window.Calendly) {
      initWidget();
      return;
    }

    if (existingScript) {
      existingScript.addEventListener("load", initWidget);
      return () => existingScript.removeEventListener("load", initWidget);
    }

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = initWidget;
    document.body.appendChild(script);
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
          className="mt-6 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          Jump to the form
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl">Schedule your discovery call</h2>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 text-sm text-muted-foreground transition hover:text-accent"
        >
          Open in Calendly
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <div
        ref={containerRef}
        className="min-h-[700px] w-full overflow-hidden rounded-2xl border border-border bg-card/20"
      />
    </div>
  );
}
