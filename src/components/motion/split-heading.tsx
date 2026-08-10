"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Reveals a heading line by line on scroll, each line clipped from below.
 *
 * Lines are split in the browser after layout, so the wrap points are the real
 * ones at that viewport rather than something guessed at build time. The plain
 * text stays in the DOM until the split runs, so search engines and assistive
 * tech always see the whole heading, and if JS never runs nothing is hidden.
 *
 * GSAP is loaded dynamically to keep it out of the initial bundle, and the
 * whole effect is skipped under reduced motion.
 */
export function SplitHeading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const text = ref.current.textContent ?? "";
      const words = text.split(" ");

      // Rebuild as words so the browser wraps naturally, then measure which
      // words share a top offset to find the real line boxes.
      ref.current.textContent = "";
      const spans = words.map((word, i) => {
        const s = document.createElement("span");
        s.textContent = i === words.length - 1 ? word : `${word} `;
        s.style.display = "inline-block";
        s.style.whiteSpace = "pre";
        ref.current!.appendChild(s);
        return s;
      });

      const lines: HTMLSpanElement[][] = [];
      let lastTop: number | null = null;
      for (const s of spans) {
        const top = s.offsetTop;
        if (lastTop === null || top !== lastTop) lines.push([]);
        lines[lines.length - 1]!.push(s);
        lastTop = top;
      }

      // Wrap each line in a clipping mask.
      ref.current.textContent = "";
      const inners: HTMLSpanElement[] = [];
      for (const line of lines) {
        const outer = document.createElement("span");
        outer.style.display = "block";
        outer.style.overflow = "hidden";
        const inner = document.createElement("span");
        inner.style.display = "block";
        line.forEach((s) => inner.appendChild(s));
        outer.appendChild(inner);
        ref.current.appendChild(outer);
        inners.push(inner);
      }

      const tween = gsap.fromTo(
        inners,
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        }
      );

      cleanup = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        if (ref.current) ref.current.textContent = text;
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [children]);

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
