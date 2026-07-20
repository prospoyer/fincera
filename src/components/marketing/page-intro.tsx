import { cn } from "@/lib/utils";

type PageIntroProps = {
  label: string;
  className?: string;
};

/** Single page-level intro — not repeated as section eyebrows. */
export function PageIntro({ label, className }: PageIntroProps) {
  return (
    <p className={cn("text-sm font-semibold uppercase tracking-wide text-primary", className)}>{label}</p>
  );
}
