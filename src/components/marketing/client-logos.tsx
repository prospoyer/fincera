import Image from "next/image";
import { clientLogos, hasRealClientLogos } from "@/lib/clients";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

/**
 * The client logo rail.
 *
 * Renders nothing at all when the roster is empty, which is what happens in
 * production until real, permissioned marks land in `src/lib/clients.ts`. A
 * band captioned "trusted by" above six abstract placeholders would be a
 * hollow claim on the page whose entire job is being believed, so the section
 * removes itself rather than ship one.
 *
 * In development the placeholders render so the layout can be reviewed — the
 * rail's spacing, optical sizing and marquee track length are all final, and
 * swapping in a real logo is a one-line data change.
 *
 * The heading changes with the roster: while every mark is a placeholder it
 * says what it is. Once real logos arrive it makes the claim.
 */
export function ClientLogos({ className }: { className?: string }) {
  if (clientLogos.length === 0) return null;

  return (
    <section
      className={cn("surface-wash border-y border-border py-12", className)}
      aria-labelledby="clients-heading"
    >
      <SiteShell>
        <p id="clients-heading" className="eyebrow text-muted-foreground">
          {hasRealClientLogos
            ? "Operators who trust us with the back office"
            : "Client marks — placeholder, pending permission"}
        </p>

        <ul
          role="list"
          className="mt-7 grid grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6"
        >
          {clientLogos.map((logo) => (
            <li key={logo.id} className="flex items-center justify-center">
              <Image
                src={logo.image}
                /*
                  A placeholder is decoration and must not announce itself as a
                  client; a real mark names the company it belongs to.
                */
                alt={logo.placeholder ? "" : logo.name}
                width={logo.width}
                height={logo.height}
                className={cn(
                  "h-10 w-auto object-contain",
                  logo.placeholder
                    ? "text-muted-foreground opacity-45"
                    : "opacity-70 transition-opacity duration-300 hover:opacity-100"
                )}
              />
            </li>
          ))}
        </ul>
      </SiteShell>
    </section>
  );
}
