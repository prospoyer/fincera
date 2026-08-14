import Link from "next/link";
import { ArrowUpRight, Check, Star } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { cn } from "@/lib/utils";

/**
 * Panels for the interior-page hero aside.
 *
 * Each one shows the route's own data rather than decoration: what the page
 * is about, expressed as the thing itself. Same square geometry and hard
 * shadow as the homepage close card, so the heroes read as one family.
 */

const SHELL =
  "w-full rounded-[3px] border border-border bg-card shadow-[0_2px_4px_oklch(0.21_0.035_240/0.06),0_28px_60px_-28px_oklch(0.21_0.035_240/0.5)]";

function Panel({
  label,
  meta,
  children,
  className,
}: {
  label: string;
  meta?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(SHELL, className)}>
      <div className="flex items-baseline justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
        <span className="font-display text-sm font-semibold">{label}</span>
        {meta ? (
          <span className="font-mono-stat shrink-0 text-[0.6875rem] whitespace-nowrap text-primary">
            {meta}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

/** An index of links — used for the services hero. */
/** A plain checked list — used for pricing factors and call facts. */
export function HeroListAside({
  label,
  meta,
  items,
  footnote,
}: {
  label: string;
  meta?: string;
  items: readonly string[];
  footnote?: string;
}) {
  return (
    <Panel label={label} meta={meta}>
      <ul className="space-y-3.5 px-5 py-5 sm:px-6">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-snug">
            <span
              className="mt-px flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-accent/25"
              aria-hidden
            >
              <Check className="h-2.5 w-2.5 text-primary" strokeWidth={3.5} />
            </span>
            <span className="text-foreground/85">{item}</span>
          </li>
        ))}
      </ul>
      {footnote ? (
        <p className="border-t border-border bg-muted/50 px-5 py-3 text-xs text-muted-foreground sm:px-6">
          {footnote}
        </p>
      ) : null}
    </Panel>
  );
}
