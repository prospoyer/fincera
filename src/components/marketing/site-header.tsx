"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

/**
 * The floating navigation capsule.
 *
 * One fixed, detached bar rendered once by the marketing layout, rather than
 * an in-flow header repeated inside every hero. It stays with the reader down
 * the whole page: on a site whose primary action is booking a call, sending
 * someone back to the top to find that button is the wrong trade.
 *
 * Two destinations only — everything else is a section of the homepage now —
 * and the booking action sits in the capsule rather than competing as a nav
 * item.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) =>
    cn(
      "relative py-1 text-sm font-medium transition-colors",
      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100",
      "hover:text-foreground",
      pathname === href
        ? "text-foreground after:scale-x-100"
        : "text-muted-foreground"
    );

  return (
    /*
      A full-bleed bar at the top of the page, in normal flow.

      Not fixed: it belongs to the top of the document and scrolls away with
      it, so the first screen reads as the page rather than as a frame wrapped
      around one, and nothing follows the reader down. The booking action is
      carried by the hero and by the sticky bar on small screens, so leaving
      with the scroll costs nothing.

      It is the same object on every route, which is why it lives in the
      marketing layout rather than inside each hero. The plate is paper: it
      sits above the dark hero, and a light plate is what lets the wordmark
      keep its own navy — on the bare navy ground the logo was navy on navy and
      effectively disappeared.
    */
    <header className="relative z-50 border-b border-border/70 bg-paper pt-[env(safe-area-inset-top)]">
      <SiteShell className="flex h-16 items-center justify-between gap-3 sm:h-20">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src="/brand/logo.png"
            alt="Fincera Accounting"
            width={420}
            height={120}
            priority
            className="h-10 w-auto transition group-hover:opacity-90 sm:h-12 lg:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={cn(
                linkClass(link.href),
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
            className="font-mono-stat inline-flex min-h-11 items-center gap-2 rounded-full text-xs text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Phone className="h-3.5 w-3.5 text-primary" aria-hidden />
            {siteConfig.phone}
          </a>
          <Button asChild variant="gold" size="cta" className="h-10">
            <Link href="/book">Book a call</Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className="min-h-11 min-w-11 rounded-full text-primary hover:bg-primary/8 hover:text-primary"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[min(100%,20rem)] gap-0 border-border bg-background p-0 sm:max-w-sm"
          >
            <SheetHeader className="flex-row items-center justify-between border-b border-border px-5 py-4 pr-14">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Link href="/" onClick={() => setOpen(false)}>
                <Image
                  src="/brand/logo.png"
                  alt="Fincera Accounting"
                  width={180}
                  height={52}
                  className="h-10 w-auto max-w-[11rem] object-contain object-left"
                />
              </Link>
            </SheetHeader>

            <nav className="flex flex-1 flex-col px-3 py-4" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-md px-3 py-3.5 text-base font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    pathname === link.href
                      ? "border-l-2 border-accent bg-primary/[0.06] text-primary"
                      : "border-l-2 border-transparent text-foreground hover:bg-muted hover:text-primary"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto border-t border-border px-5 py-5">
              <a
                href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden />
                {siteConfig.phone}
              </a>
              <Button
                asChild
                variant="gold"
                size="cta-lg"
                className="mt-4 w-full"
              >
                <Link href="/book" onClick={() => setOpen(false)}>
                  Book a call
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </SiteShell>
    </header>
  );
}
