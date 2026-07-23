import Link from "next/link";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found on Fincera Accounting.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="section-pad">
      <SiteShell narrow className="text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          404
        </p>
        <h1 className="display-lg mt-4 font-display">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          That URL does not exist. Head back to the homepage or book a discovery call.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/book">Book a call</Link>
          </Button>
        </div>
      </SiteShell>
    </main>
  );
}
