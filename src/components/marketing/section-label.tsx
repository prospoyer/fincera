import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-px w-8 bg-copper" aria-hidden />
      <span className="font-mono-stat text-[11px] uppercase tracking-[0.22em] text-copper">
        {children}
      </span>
    </div>
  );
}
