import { stackTools } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

/*
  Same seamless rule as the credentials rail: the track animates by -50%, so
  half of it must exceed the widest viewport or the loop visibly gaps.
*/
const MARQUEE_COPIES = 4;

/**
 * Platforms rail — wordmarks only, by design.
 *
 * Logos belong to the credentials rail under the hero. Repeating them here
 * would show the same marks twice on one page, so this rail stays text.
 */
export function StackMarquee({ className }: { className?: string }) {
  return (
    <section
      className={cn("border-b border-border bg-background py-12", className)}
      aria-label="Platforms we work in"
    >
      <SiteShell>
        <p className="eyebrow text-muted-foreground">
          Certified in the platforms you already run
        </p>
      </SiteShell>

      {/* Static wrapped list for reduced motion and narrow screens. */}
      <SiteShell className="credentials-static mt-6 !justify-start gap-x-3 gap-y-3">
        {stackTools.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground"
          >
            {tool}
          </span>
        ))}
      </SiteShell>

      <div
        className="credentials-animated marquee-mask mt-6 overflow-hidden"
        aria-hidden="true"
      >
        <ul className="animate-marquee flex w-max items-center">
          {Array.from({ length: MARQUEE_COPIES }).map((_, copy) => (
            <li key={copy} className="flex list-none items-center">
              {stackTools.map((tool) => (
                <span
                  key={`${tool}-${copy}`}
                  className="shrink-0 border-r border-border/70 px-6 font-display text-base font-medium whitespace-nowrap text-muted-foreground sm:px-9 sm:text-lg"
                >
                  {tool}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
