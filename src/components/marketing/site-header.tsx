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
 * Header in normal flow, not fixed.
 *
 * It belongs to the hero and scrolls away with it, so the first screen reads
 * as the page rather than as a frame wrapped around one. Two destinations
 * only — everything else is a section of the homepage now — and the booking
 * action sits in the CTA rather than competing as a nav item.
 */
export function SiteHeader({ onDark = false }: { onDark?: boolean } = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) =>
    cn(
      "relative py-1 text-sm font-medium transition-colors",
      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100",
      onDark
        ? cn(
            "hover:text-primary-foreground",
            pathname === href
              ? "text-primary-foreground after:scale-x-100"
              : "text-primary-foreground/70"
          )
        : cn(
            "hover:text-foreground",
            pathname === href
              ? "text-foreground after:scale-x-100"
              : "text-muted-foreground"
          )
    );

  return (
    <header className="relative z-50 bg-transparent pt-[env(safe-area-inset-top)]">
      <SiteShell className="flex h-20 items-center justify-between sm:h-24 lg:h-28">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {/* Larger than a utility header mark: this is the hero's wordmark. */}
          {/*
            The reversed mark is the client's own logo with the navy ink
            mapped to white and the gold left exactly as it is — the navy
            wordmark would be all but invisible on a navy ground.
          */}
          <Image
            src={onDark ? "/brand/logo-reversed.png" : "/brand/logo.png"}
            alt="Fincera Accounting"
            width={420}
            height={120}
            priority
            className="h-11 w-auto transition group-hover:opacity-90 sm:h-14 md:h-16 lg:h-20"
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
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
            className={cn(
              "font-mono-stat inline-flex min-h-11 items-center gap-2 rounded-sm text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              onDark
                ? "text-primary-foreground/70 hover:text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Phone
              className={cn("h-3.5 w-3.5", onDark ? "text-accent" : "text-primary")}
              aria-hidden
            />
            {siteConfig.phone}
          </a>
          <Button asChild variant="gold" size="cta" className="h-11">
            <Link href="/book">Book a call</Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className={cn(
                "min-h-11 min-w-11",
                onDark && "text-primary-foreground hover:bg-primary-foreground/10"
              )}
            >
              <Menu className="h-5 w-5" />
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
