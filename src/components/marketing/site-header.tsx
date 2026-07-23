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

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href: string, accent = false) =>
    cn(
      "text-sm transition hover:text-foreground",
      pathname === href
        ? "font-medium text-foreground"
        : accent
          ? "font-medium text-primary"
          : "text-muted-foreground"
    );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <SiteShell className="flex h-[4.5rem] items-center justify-between lg:h-20">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src="/brand/logo.png"
            alt="Fincera Accounting"
            width={210}
            height={60}
            priority
            className="h-11 w-auto transition group-hover:opacity-90 lg:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={cn(
                linkClass(link.href, link.href === "/book"),
                "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden />
            {siteConfig.phone}
          </a>
          <Button
            asChild
            className="glow-brand h-11 rounded-full bg-accent px-5 text-accent-foreground hover:bg-accent/90"
          >
            <Link href="/book">Free Consultation</Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className="min-h-11 min-w-11"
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

            <nav
              className="flex flex-1 flex-col px-3 py-4"
              aria-label="Mobile"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-3.5 text-base font-medium transition",
                    pathname === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted hover:text-primary"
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
                className="mt-4 h-12 w-full rounded-full bg-accent text-base text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/book" onClick={() => setOpen(false)}>
                  Free Consultation
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </SiteShell>
    </header>
  );
}
