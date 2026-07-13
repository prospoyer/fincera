import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandBadgeProps = {
  src: string;
  alt: string;
  href?: string;
  width?: number;
  height?: number;
  confirmed?: boolean;
  className?: string;
  imageClassName?: string;
};

export function BrandBadge({
  src,
  alt,
  href,
  width = 120,
  height = 40,
  confirmed = true,
  className,
  imageClassName,
}: BrandBadgeProps) {
  const content = (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl border border-border bg-card px-4 py-3 transition",
        !confirmed && "opacity-50 grayscale",
        href && "hover:border-primary/50",
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={cn("h-8 w-auto max-w-[9rem] object-contain object-left lg:h-9", imageClassName)}
      />
      <span className="sr-only">{alt}</span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} target="_blank" rel="noopener noreferrer" title={alt}>
        {content}
      </Link>
    );
  }

  return content;
}
