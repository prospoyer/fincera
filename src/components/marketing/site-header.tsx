"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, Phone } from "lucide-react";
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

  /* Active state is a gold underline rather than a colour swap, so the nav
     keeps one weight and one colour at rest. */
  const linkClass = (href: string) =>
    cn(
      "relative py-1 text-sm font-medium transition-colors hover:text-foreground",
      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100",
      pathname === href
        ? "text-foreground after:scale-x-100"
        : "text-muted-foreground"
    );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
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
          {navLinks.map((link) => {
            const children = "children" in link ? link.children : undefined;
            const active =
              pathname === link.href ||
              children?.some((c) => c.href === pathname);

            if (!children) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    linkClass(link.href),
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  )}
                >
                  {link.label}
                </Link>
              );
            }

            /*
              Opens on hover and on keyboard focus within, so the menu is
              reachable by tab as well as by pointer. The parent stays a real
              link, so Tools is still a destination and not just a toggle.
            */
            return (
              <div key={link.href} className="group/menu relative">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    linkClass(link.href),
                    active && "text-foreground after:scale-x-100",
                    "inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  )}
                >
                  {link.label}
                  <ChevronDown
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover/menu:rotate-180"
                    aria-hidden
                  />
                </Link>

                <div
                  className={cn(
                    "invisible absolute top-full left-1/2 z-50 w-64 -translate-x-1/2 pt-3 opacity-0",
                    "transition-[opacity,visibility] duration-200",
                    "group-hover/menu:visible group-hover/menu:opacity-100",
                    "group-focus-within/menu:visible group-focus-within/menu:opacity-100"
                  )}
                >
                  <ul className="tile overflow-hidden py-1 shadow-[0_2px_4px_oklch(0.21_0.035_240/0.06),0_24px_48px_-24px_oklch(0.21_0.035_240/0.45)]">
                    {children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={
                            pathname === child.href ? "page" : undefined
                          }
                          className={cn(
                            "block px-4 py-2.5 text-sm transition-colors",
                            pathname === child.href
                              ? "bg-primary/[0.06] text-primary"
                              : "text-foreground/85 hover:bg-muted hover:text-primary"
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
            className="font-mono-stat inline-flex min-h-11 items-center gap-2 rounded-sm text-xs text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Phone className="h-3.5 w-3.5 text-primary" aria-hidden />
            {siteConfig.phone}
          </a>
          <Button asChild variant="gold" size="cta" className="h-11">
            <Link href="/book">Free books check</Link>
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
              {navLinks.map((link) => {
                const children = "children" in link ? link.children : undefined;
                return (
                  <div key={link.href}>
                    <Link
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
                    {children ? (
                      <ul className="mb-1 ml-3 border-l border-border pl-3">
                        {children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={
                                pathname === child.href ? "page" : undefined
                              }
                              onClick={() => setOpen(false)}
                              className={cn(
                                "block rounded-md px-3 py-2.5 text-sm transition",
                                pathname === child.href
                                  ? "text-primary"
                                  : "text-muted-foreground hover:text-primary"
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}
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
                  Free books health check
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </SiteShell>
    </header>
  );
}
