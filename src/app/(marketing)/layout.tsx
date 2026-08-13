import Link from "next/link";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { StickyCtaBar } from "@/components/marketing/sticky-cta-bar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
      >
        Skip to main content
      </Link>
      {/*
        Rendered once, here, rather than inside each hero. It is fixed, so it
        no longer occupies flow space — every surface that used to sit under an
        in-flow header now carries its own top padding instead.
      */}
      <SiteHeader />
      <main
        id="main-content"
        className="min-h-screen w-full overflow-x-hidden pb-20 lg:pb-0"
      >
        {children}
      </main>
      <StickyCtaBar />
      <SiteFooter />
    </>
  );
}
