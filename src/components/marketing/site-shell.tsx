import { cn } from "@/lib/utils";

type SiteShellProps = {
  children: React.ReactNode;
  className?: string;
  /** Legal / long prose: tighter reading measure. */
  narrow?: boolean;
};

/**
 * Page content rail — wide marketing width with fluid side padding.
 * Avoids a “floating centered card” feel on large monitors.
 */
export function SiteShell({ children, className, narrow }: SiteShellProps) {
  return (
    <div
      className={cn(
        "box-border w-full min-w-0 max-w-full",
        "px-4 sm:px-8 md:px-10 lg:px-14 xl:px-16 2xl:px-20",
        "[padding-left:max(1rem,env(safe-area-inset-left))] [padding-right:max(1rem,env(safe-area-inset-right))]",
        narrow
          ? "mx-auto max-w-3xl"
          : "mx-auto max-w-[100rem]",
        className
      )}
    >
      {children}
    </div>
  );
}
