import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";

export function PromoBanner() {
  return (
    <div className="border-b border-accent/20 bg-accent/10">
      <SiteShell className="flex items-center justify-center py-2.5">
        <p className="text-center text-xs font-medium text-foreground sm:text-sm">
          <span className="text-accent">{siteConfig.location}</span>
          <span className="mx-2 text-muted-foreground">·</span>
          {siteConfig.promo}
          <span className="mx-2 hidden text-muted-foreground sm:inline">·</span>
          <Link
            href="/book"
            className="ml-1 hidden text-accent underline-offset-4 hover:underline sm:inline"
          >
            Book free call
          </Link>
        </p>
      </SiteShell>
    </div>
  );
}
