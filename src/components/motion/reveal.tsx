"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Reveal arms itself from an effect rather than starting hidden in the
 * markup. If JS never runs, `is-armed` is never applied and the content is
 * simply visible — nothing is left behind an observer that will not fire.
 */
function useScrollReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-visible");
      return;
    }

    node.classList.add("is-armed");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, style: delay ? { transitionDelay: `${delay}s` } : undefined };
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { ref, style } = useScrollReveal(delay);

  return (
    <div ref={ref} className={cn("scroll-reveal", className)} style={style}>
      {children}
    </div>
  );
}

/**
 * Heading entrance: a bottom-up clip wipe rather than another fade-up.
 *
 * The text itself never moves, only the clip rectangle, so this cannot shift
 * layout — the page holds CLS 0.00. Wrap a heading, not a whole section.
 */
export function RevealMask({ children, className }: RevealProps) {
  const { ref } = useScrollReveal();

  return (
    <div ref={ref} className={cn("reveal-mask", className)}>
      {children}
    </div>
  );
}

/** Reveals its direct children in sequence — see `.stagger` in globals.css. */
export function StaggerChildren({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref } = useScrollReveal();

  return (
    <div ref={ref} className={cn("stagger", className)}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
