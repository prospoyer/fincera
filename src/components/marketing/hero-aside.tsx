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
export function HeroIndexAside({
  label,
  meta,
  items,
}: {
  label: string;
  meta?: string;
  items: readonly { title: string; href: string }[];
}) {
  return (
    <Panel label={label} meta={meta}>
      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex items-center justify-between gap-4 px-5 py-3.5 text-sm transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-6"
            >
              <span className="text-foreground/85 group-hover:text-primary">
                {item.title}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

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

/** Rating with its star distribution — used for the reviews hero. */
export function HeroRatingAside({
  rating,
  count,
  distribution,
}: {
  rating: number;
  count: number;
  distribution: Readonly<Record<number, number>>;
}) {
  return (
    <Panel label="Google rating" meta={`${count} verified`}>
      <div className="px-5 py-5 sm:px-6">
        <div className="flex items-end gap-3">
          <p className="figure-xl text-foreground">
            <NumberFlow
              value={rating}
              format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
            />
          </p>
          <div className="mb-1.5 flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-accent text-accent" aria-hidden />
            ))}
          </div>
        </div>

        <dl className="rule mt-5 space-y-2 pt-5">
          {[5, 4, 3, 2, 1].map((stars) => {
            const n = distribution[stars] ?? 0;
            const pct = count > 0 ? (n / count) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3">
                <dt className="font-mono-stat w-4 shrink-0 text-xs text-muted-foreground">
                  {stars}
                </dt>
                <dd className="flex flex-1 items-center gap-3">
                  <span
                    className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"
                    aria-hidden
                  >
                    <span
                      className="block h-full rounded-full bg-accent"
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                  <span className="font-mono-stat w-6 shrink-0 text-right text-xs text-muted-foreground">
                    <NumberFlow value={n} />
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </Panel>
  );
}
