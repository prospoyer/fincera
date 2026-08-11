"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

export function StickyCtaBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden [@media(max-height:600px)]:hidden"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-lg gap-2">
        <Button asChild variant="gold" size="cta" className="h-11 flex-1">
          <Link href="/book">Free books check</Link>
        </Button>
        <Button
          asChild
          variant="quiet"
          size="cta"
          className="h-11 shrink-0 px-4"
        >
          <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}>
            <Phone className="mr-1.5 h-4 w-4" aria-hidden />
            Call
          </a>
        </Button>
      </div>
    </div>
  );
}
