import { cn } from "@/lib/utils";

type SiteShellProps = {
  children: React.ReactNode;
  className?: string;
  /** Inner pages: optional cap for long prose. Marketing sections stay full width. */
  narrow?: boolean;
};

export function SiteShell({ children, className, narrow }: SiteShellProps) {
  return (
    <div
      className={cn(
        "box-border w-full max-w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24",
        narrow && "mx-auto max-w-5xl",
        className
      )}
    >
      {children}
    </div>
  );
}
