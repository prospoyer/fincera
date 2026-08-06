import { Check } from "lucide-react";
import { storyBeats } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const { closeCard } = storyBeats.hero;

/**
 * Hero card: a plain statement of what the client receives each month.
 *
 * Intentionally NOT a mock dashboard. The brief rules out fake live metrics
 * and product chrome, so this carries no figures, no status pills and no
 * invented account counts — only claims the firm actually makes.
 */
export function CloseReportCard({ className }: { className?: string }) {
  return (
    <figure
      className={cn(
        "w-full rounded-[3px] border border-border bg-card",
        "shadow-[0_2px_4px_oklch(0.21_0.035_240/0.06),0_28px_60px_-28px_oklch(0.21_0.035_240/0.5)]",
        className
      )}
    >
      <figcaption className="flex items-baseline justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
        <span className="font-display text-sm font-semibold">
          {closeCard.label}
        </span>
        <span className="font-mono-stat shrink-0 text-[0.6875rem] whitespace-nowrap text-primary">
          {closeCard.period}
        </span>
      </figcaption>

      <ul className="space-y-3.5 px-5 py-5 sm:px-6">
        {closeCard.items.map((item) => (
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
    </figure>
  );
}
