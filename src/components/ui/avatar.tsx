import { cn } from "@/lib/utils";

type AvatarProps = {
  name: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
};

const sizeClasses = {
  sm: "h-10 w-10 text-sm",
  md: "h-14 w-14 text-base",
  lg: "h-20 w-20 text-xl",
  xl: "h-28 w-28 text-3xl",
} as const;

function initialsFromName(name: string) {
  const parts = name
    .replace(/[.,]/g, "")
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[parts.length - 1]![0] ?? ""}`.toUpperCase();
}

export function Avatar({ name, className, size = "md" }: AvatarProps) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-display font-semibold text-primary",
        sizeClasses[size],
        className
      )}
      aria-hidden
    >
      {initialsFromName(name)}
    </div>
  );
}
