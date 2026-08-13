"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { CalendarClock, ClipboardList, Stethoscope } from "lucide-react";
import { tools } from "@/lib/tools";
import { SiteShell } from "@/components/marketing/site-shell";
import { ScopingTool } from "@/components/marketing/scoping-tool";
import { HealthCheckTool } from "@/components/marketing/health-check-tool";
import { CloseDateTool } from "@/components/marketing/close-date-tool";
import { cn } from "@/lib/utils";

const ICONS = { ClipboardList, Stethoscope, CalendarClock } as const;

/**
 * Derived, never typed. A hard-coded "Three tools" beside a list rendering a
 * different number is the exact mismatch this site has shipped before.
 */
const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six"];
const toolCount = COUNT_WORDS[tools.length] ?? String(tools.length);

/**
 * All three tools on the homepage, switched rather than paginated.
 *
 * Tabs are real buttons in a tablist, and now a complete one: roving
 * tabindex, arrow keys on both axes, Home/End. A tablist that traps every tab
 * in the sequential tab order and ignores arrow keys announces a pattern it
 * does not implement, which is worse for a screen reader user than plain
 * buttons would have been.
 *
 * Only the selected tool mounts: each questionnaire carries its own Motion
 * provider, and mounting all three would run that work for two panels nobody
 * is looking at. Because the unselected panels do not exist, `aria-controls`
 * is set only on the selected tab — pointing it at an absent id is an invalid
 * reference, not a promise of one.
 *
 * Switching panels changes the height below the tab list but never above it,
 * so nothing the reader is looking at moves; the swap is also user-initiated
 * and carries `hadRecentInput`. No entrance motion here — the tools animate
 * their own steps, and a second layer on top of that reads as lag.
 *
 * `id="tools"` is load-bearing: /tools and /tools/* were deleted and 301 here.
 */
export function ToolsSection() {
  const [active, setActive] = useState<string>("books-health");
  const tabRefs = useRef(new Map<string, HTMLButtonElement | null>());

  const focusTab = (index: number) => {
    const slug = tools[index]?.slug;
    if (!slug) return;
    setActive(slug);
    tabRefs.current.get(slug)?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tools.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    focusTab(next);
  };

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      /*
        Gold, at band scale. The tools are the one place on the page a visitor
        can do something before talking to anyone, so the section that offers
        them is the one that earns the accent across a whole surface rather
        than as a highlight inside it. Navy type on gold, matching the closing
        CTA, so the two "act now" moments share a colour.
      */
      className="bg-accent section-pad scroll-mt-8 text-accent-foreground"
    >
      <SiteShell>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="tools-heading" className="display-lg font-display">
              Answer a few questions.
              <span className="block text-white">
                Get a straight answer.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-accent-foreground/80 sm:text-lg">
              {toolCount} tools, no sign-up and no email address. None of them
              pretends to have seen your books, and none of them quotes you a
              price a CPA has not stood behind.
            </p>

            {/*
              One per row on a phone and in the desktop sidebar; three across
              in the tablet band, where a full-width row would be 700px of
              mostly empty card. Vertical is the layout most readers get, so
              that is what `aria-orientation` reports — both axes work either
              way.
            */}
            <div
              role="tablist"
              aria-label="Free tools"
              aria-orientation="vertical"
              className="mt-8 grid gap-2.5 md:grid-cols-3 lg:grid-cols-1"
            >
              {tools.map((tool, index) => {
                const Icon = ICONS[tool.icon as keyof typeof ICONS];
                const selected = active === tool.slug;
                return (
                  <button
                    key={tool.slug}
                    ref={(node) => {
                      tabRefs.current.set(tool.slug, node);
                    }}
                    role="tab"
                    id={`tool-tab-${tool.slug}`}
                    aria-selected={selected}
                    aria-controls={
                      selected ? `tool-panel-${tool.slug}` : undefined
                    }
                    tabIndex={selected ? 0 : -1}
                    type="button"
                    onClick={() => setActive(tool.slug)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={cn(
                      "group flex items-center gap-4 rounded-[3px] border px-4 py-3.5 text-left transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      "md:flex-col md:items-start md:gap-3 lg:flex-row lg:items-center lg:gap-4",
                      "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      selected
                        ? "border-[var(--ink)] bg-[var(--ink)] text-white shadow-[0_14px_30px_-18px_oklch(0.21_0.035_240/0.8)]"
                        : "border-[var(--ink)]/20 bg-[var(--ink)]/[0.06] hover:border-[var(--ink)]/45 motion-safe:hover:-translate-y-0.5"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors",
                        selected
                          ? "bg-accent text-accent-foreground"
                          : "bg-[var(--ink)]/10 text-[var(--ink)]"
                      )}
                      aria-hidden
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-base text-pretty">
                        {tool.title}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-sm",
                          selected ? "text-white/65" : "text-accent-foreground/65"
                        )}
                      >
                        {tool.minutes}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/*
            The navy frame holds the tool, it does not float it. A padded
            gutter between the frame and the card drew two nested boxes with a
            sliver of ground between them; the card now fills the frame and the
            frame reads as its edge.
          */}
          <div className="overflow-hidden rounded-[3px] border-2 border-[var(--ink)] bg-card lg:col-span-7">
            {tools.map((tool) =>
              active === tool.slug ? (
                <div
                  key={tool.slug}
                  role="tabpanel"
                  id={`tool-panel-${tool.slug}`}
                  aria-labelledby={`tool-tab-${tool.slug}`}
                >
                  {tool.slug === "scope" ? (
                    <ScopingTool />
                  ) : tool.slug === "books-health" ? (
                    <HealthCheckTool />
                  ) : (
                    <CloseDateTool />
                  )}
                </div>
              ) : null
            )}
          </div>
        </div>
      </SiteShell>
    </section>
  );
}
