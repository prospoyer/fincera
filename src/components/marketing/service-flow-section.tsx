"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  BookOpen,
  Building2,
  HeartHandshake,
  LineChart,
  Receipt,
  TrendingUp,
  Users,
} from "lucide-react";
import { serviceFlow, serviceFlowSpine } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

const ICONS = {
  BookOpen,
  Receipt,
  TrendingUp,
  Users,
  Building2,
  HeartHandshake,
  LineChart,
} as const;

/* ---------------------------------------------------------------------------
   Geometry

   One viewBox, fixed. Every service reuses the same spine, so switching
   service changes only the words at each end — which is the argument the
   diagram exists to make: whoever you are, the same person does the work and
   the same CPA checks it.
   ------------------------------------------------------------------------ */

/*
  Widened from 1000 to 1200 so the label columns are 300 units each.

  SVG <text> does not wrap, so a label that outgrows its column is silently
  clipped at the viewBox edge rather than reflowing — which is exactly what
  happened at 1000 wide with 21-unit type. The longest string either side is
  "A close date you can plan around" at 32 characters; at 15 units that needs
  roughly 255 units, so 300 leaves headroom for a longer service label later.
*/
const W = 1200;
const H = 386;

const IN_X = 288;
const OUT_X = 912;
const MID_X = 600;
const PILL_W = 300;

const IN_Y = [78, 213, 348];
const OUT_Y = [90, 213, 336];
const BOOKKEEPER_Y = 168;
const CPA_Y = 300;

/** A flat-ended S-curve. Horizontal control points keep the joins tangent. */
function link(x1: number, y1: number, x2: number, y2: number) {
  const dx = (x2 - x1) * 0.52;
  return `M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

const INTAKE = IN_Y.map((y) => link(IN_X + 12, y, MID_X - PILL_W / 2, BOOKKEEPER_Y));
const HANDOFF = link(MID_X, BOOKKEEPER_Y + 33, MID_X, CPA_Y - 33);
const DELIVERY = OUT_Y.map((y) => link(MID_X + PILL_W / 2, CPA_Y, OUT_X - 12, y));

/**
 * How the work actually moves, drawn.
 *
 * The client asked for an animated flowchart of the services. The version that
 * would have been easy — seven boxes with arrows between them — describes an
 * org chart, not a service. This one describes the transaction: what the client
 * hands over, who touches it, and what comes back. Picking a service relabels
 * both ends and leaves the middle alone, which is the whole point.
 *
 * Two renderings of one dataset. From `md` up it is the diagram; below that it
 * is a vertical list with the same three stages, because five labels either
 * side of a spine cannot survive a 375px viewport and hiding half the content
 * would be worse than losing the picture. Neither rendering is `aria-hidden` —
 * the SVG carries its labels as real `<text>` inside a `role="img"` group with
 * a description, so a screen reader gets the flow in reading order either way.
 *
 * Motion: the links trace themselves once when the section arrives, then a slow
 * dash drifts along each one so the diagram reads as a flow rather than a
 * wiring schematic. Both are `stroke-dashoffset` on the compositor, so nothing
 * here can shift layout. Under `prefers-reduced-motion` the links are simply
 * drawn and the drift never starts.
 */
export function ServiceFlowSection() {
  const [active, setActive] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<number, HTMLButtonElement | null>());
  const uid = useId().replace(/:/g, "");

  const service = serviceFlow[active];

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -18% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const focusTab = (index: number) => {
    setActive(index);
    tabRefs.current.get(index)?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = serviceFlow.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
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
      className="surface-ink-deep grain relative overflow-hidden section-pad"
      aria-labelledby="flow-heading"
    >
      <SiteShell className="relative z-2">
        <div className="max-w-3xl">
          <h2
            id="flow-heading"
            className="display-lg font-display text-balance text-primary-foreground"
          >
            One person does the work.
            <span className="block text-primary-foreground/55">
              A CPA checks it. Every service, every month.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
            Pick what you need. The ends change; the middle never does.
          </p>
        </div>

        {/* Service picker */}
        <div
          role="tablist"
          aria-label="Services"
          className="mt-10 flex flex-wrap gap-2 sm:mt-12"
        >
          {serviceFlow.map((item, index) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            const selected = index === active;
            return (
              <button
                key={item.slug}
                ref={(node) => {
                  tabRefs.current.set(index, node);
                }}
                role="tab"
                type="button"
                id={`flow-tab-${item.slug}`}
                aria-selected={selected}
                aria-controls={`flow-panel-${uid}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={cn(
                  "flex min-h-11 items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm transition-colors duration-300",
                  "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/50",
                  selected
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-primary-foreground/20 text-primary-foreground/70 hover:border-primary-foreground/40 hover:text-primary-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          id={`flow-panel-${uid}`}
          role="tabpanel"
          aria-labelledby={`flow-tab-${service.slug}`}
          ref={sectionRef}
          className="mt-10 sm:mt-14"
        >
          {/* ── Diagram, md and up ───────────────────────────────────── */}
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className={cn("service-flow hidden w-full md:block", drawn && "is-drawn")}
            role="img"
            aria-label={`${service.label}: ${service.inputs.join(", ")} go to your dedicated bookkeeper, are reviewed by a Big-4 CPA, and come back as ${service.outputs.join(", ")}.`}
          >
            <defs>
              <linearGradient id={`flow-in-${uid}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--paper)" stopOpacity="0.16" />
                <stop offset="100%" stopColor="var(--paper)" stopOpacity="0.42" />
              </linearGradient>
              <linearGradient id={`flow-out-${uid}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.18" />
              </linearGradient>
            </defs>

            {/* Links first, so the nodes sit on top of their own ends. */}
            <g fill="none" strokeWidth="1.4" vectorEffect="non-scaling-stroke">
              {INTAKE.map((d, i) => (
                <g key={`in-${i}`}>
                  <path d={d} stroke={`url(#flow-in-${uid})`} pathLength={1} className="flow-link" style={{ animationDelay: `${i * 90}ms` }} />
                  <path d={d} stroke="var(--paper)" strokeOpacity="0.5" pathLength={1} className="flow-pulse" style={{ animationDelay: `${i * 700}ms` }} />
                </g>
              ))}
              <path d={HANDOFF} stroke={`url(#flow-in-${uid})`} pathLength={1} className="flow-link" style={{ animationDelay: "300ms" }} />
              {DELIVERY.map((d, i) => (
                <g key={`out-${i}`}>
                  <path d={d} stroke={`url(#flow-out-${uid})`} pathLength={1} className="flow-link" style={{ animationDelay: `${400 + i * 90}ms` }} />
                  <path d={d} stroke="var(--accent)" strokeOpacity="0.6" pathLength={1} className="flow-pulse" style={{ animationDelay: `${350 + i * 700}ms` }} />
                </g>
              ))}
            </g>

            {/* Inputs */}
            <g className="flow-label">
              <text x={IN_X} y={30} textAnchor="end" className="flow-eyebrow">
                YOU HAND OVER
              </text>
              {service.inputs.map((label, i) => (
                <text key={label} x={IN_X} y={IN_Y[i]} textAnchor="end" className="flow-node-text">
                  {label}
                </text>
              ))}
            </g>

            {/* The two constants */}
            <g>
              <rect
                x={MID_X - PILL_W / 2}
                y={BOOKKEEPER_Y - 33}
                width={PILL_W}
                height={66}
                rx="33"
                fill="var(--accent)"
              />
              <text x={MID_X} y={BOOKKEEPER_Y + 5} textAnchor="middle" className="flow-spine-text">
                {serviceFlowSpine[0].title}
              </text>

              <rect
                x={MID_X - PILL_W / 2}
                y={CPA_Y - 33}
                width={PILL_W}
                height={66}
                rx="33"
                fill="none"
                stroke="var(--paper)"
                strokeOpacity="0.4"
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
              />
              <text x={MID_X} y={CPA_Y + 5} textAnchor="middle" className="flow-spine-text flow-spine-text-quiet">
                {serviceFlowSpine[1].title}
              </text>
            </g>

            {/* Outputs */}
            <g className="flow-label">
              <text x={OUT_X} y={30} textAnchor="start" className="flow-eyebrow">
                YOU GET BACK
              </text>
              {service.outputs.map((label, i) => (
                <text key={label} x={OUT_X} y={OUT_Y[i]} textAnchor="start" className="flow-node-text">
                  {label}
                </text>
              ))}
            </g>
          </svg>

          {/* ── Stacked, below md ────────────────────────────────────── */}
          <div className="md:hidden">
            <FlowStage eyebrow="You hand over" items={service.inputs} />
            <FlowSpineCard {...serviceFlowSpine[0]} accent />
            <FlowSpineCard {...serviceFlowSpine[1]} />
            <FlowStage eyebrow="You get back" items={service.outputs} tone="accent" />
          </div>
        </div>
      </SiteShell>
    </section>
  );
}

function FlowStage({
  eyebrow,
  items,
  tone,
}: {
  eyebrow: string;
  items: readonly string[];
  tone?: "accent";
}) {
  return (
    <div className="py-2">
      <p className="eyebrow text-primary-foreground/50">{eyebrow}</p>
      <ul role="list" className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              "flex items-start gap-3 text-base leading-snug",
              tone === "accent"
                ? "text-primary-foreground"
                : "text-primary-foreground/80"
            )}
          >
            <span
              className={cn(
                "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                tone === "accent" ? "bg-accent" : "bg-primary-foreground/40"
              )}
              aria-hidden
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FlowSpineCard({
  title,
  body,
  accent,
}: {
  title: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div className="relative my-4 pl-6">
      {/* The connector, so the stack still reads as a flow on a phone. */}
      <span
        className="absolute left-[3px] top-0 h-full w-px bg-primary-foreground/20"
        aria-hidden
      />
      <div
        className={cn(
          "rounded-[3px] border p-4",
          accent
            ? "border-accent bg-accent text-accent-foreground"
            : "border-primary-foreground/25 text-primary-foreground"
        )}
      >
        <p className="font-display text-lg">{title}</p>
        <p
          className={cn(
            "mt-1.5 text-sm leading-relaxed",
            accent ? "text-accent-foreground/80" : "text-primary-foreground/65"
          )}
        >
          {body}
        </p>
      </div>
    </div>
  );
}
