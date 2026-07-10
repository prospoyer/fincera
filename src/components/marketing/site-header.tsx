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
          ? "text-accent"
          : "text-muted-foreground"
    );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <SiteShell className="flex h-16 items-center justify-between lg:h-[4.75rem]">
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/brand/logo.png"
            alt="Fincera Accounting"
            width={168}
            height={48}
            className="h-9 w-auto transition group-hover:opacity-90 lg:h-10"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={linkClass(link.href, link.href === "/book")}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden />
            {siteConfig.phone}
          </a>
          <Button
            asChild
            className="glow-brand rounded-full bg-accent px-5 text-accent-foreground hover:bg-accent/90"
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
          <SheetContent side="right" className="border-border bg-background">
            <SheetHeader>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Image
                src="/brand/logo.png"
                alt="Fincera Accounting"
                width={140}
                height={40}
                className="h-8 w-auto"
              />
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-4" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "font-display text-2xl font-semibold transition hover:text-accent",
                    pathname === link.href ? "text-accent" : "text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                className="mt-4 text-sm text-muted-foreground"
              >
                {siteConfig.phone}
              </a>
              <Button
                asChild
                className="mt-4 rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/book" onClick={() => setOpen(false)}>
                  Free Consultation
                </Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </SiteShell>
    </header>
  );
}
