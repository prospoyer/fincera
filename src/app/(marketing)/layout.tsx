import Link from "next/link";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { PromoBanner } from "@/components/marketing/promo-banner";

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
      <div className="fixed inset-x-0 top-0 z-50">
        <PromoBanner />
        <SiteHeader />
      </div>
      <main
        id="main-content"
        className="min-h-screen w-full overflow-x-hidden pt-[6.75rem] lg:pt-[7.25rem]"
      >
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
