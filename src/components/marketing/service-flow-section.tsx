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
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { serviceFlow, serviceFlowSpine } from "@/lib/site-config";
import { serviceDetails, servicePath } from "@/lib/service-pages";
import { SiteShell } from "@/components/marketing/site-shell";
import { Button } from "@/components/ui/button";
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

/*
  The bookkeeper is the hub.

  Everything the client hands over arrives at the bookkeeper, the CPA feeds
  into the bookkeeper from below, and every deliverable leaves from the
  bookkeeper. That matches how the engagement is actually sold: the client
  deals with one person, and the review is something that reaches that person
  rather than a stage the client's work is handed along to.
*/
/*
  Centred as a pair, not individually.

  At 168 and 300 the two pills spanned 135 to 333 in a 386-unit box — a centre
  of 234 against the box's 193, so the pair sat 41 units low and the diagram
  looked bottom-heavy against the label columns either side. Holding the 132
  units between them and centring the pair puts them at 127 and 259.
*/
const BOOKKEEPER_Y = 127;
const CPA_Y = 259;

/** A flat-ended S-curve. Horizontal control points keep the joins tangent. */
function link(x1: number, y1: number, x2: number, y2: number) {
  const dx = (x2 - x1) * 0.52;
  return `M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

const INTAKE = IN_Y.map((y) => link(IN_X + 12, y, MID_X - PILL_W / 2, BOOKKEEPER_Y));
/* The review, feeding up into the bookkeeper. The one vertical in the diagram. */
const HANDOFF = link(MID_X, CPA_Y - 33, MID_X, BOOKKEEPER_Y + 33);
/* Every deliverable leaves from the bookkeeper, not from the review. */
const DELIVERY = OUT_Y.map((y) =>
  link(MID_X + PILL_W / 2, BOOKKEEPER_Y, OUT_X - 12, y)
);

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
  /*
    Not every flow has a page behind it — `nonprofit` is a flow the firm runs
    but has no service page written for it — so the link is conditional rather
    than assumed.
  */
  const detail = serviceDetails.find((item) => item.slug === service.slug);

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
      /*
        The same ground as the hero and the rails above, not `surface-ink-deep`
        with its own `grain` overlay. Both drew a 44px grid, but from different
        base colours and with their own radial washes, so the join between this
        band and the rails showed as a step in tone. One class, one sheet.
      */
      className="relative overflow-hidden section-pad"
      aria-labelledby="flow-heading"
    >
      <SiteShell className="relative z-2">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="flow-heading"
            className="display-lg font-display text-balance text-primary-foreground"
          >
            One person does the work.
            <span className="block text-primary-foreground/55">
              A CPA checks it. Every service, every month.
            </span>
          </h2>
          {/*
            Replaces "Pick what you need. The ends change; the middle never
            does." — which made the reader decode a riddle to learn that the
            row below is a control. This says what to do and what stays fixed,
            in the site's own plain register.
          */}
          <p className="mx-auto mt-6 max-w-[54ch] text-pretty text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
            Choose a service to see what you hand over and what comes back. The
            two in the middle never change: the same bookkeeper, and a CPA who
            checks the work before you see it.
          </p>
        </div>

        {/*
          Service picker. Centred under the heading — the row wraps rather than
          scrolling, so centring cannot strand a chip out of reach the way it
          would inside an overflow container.
        */}
        <div
          role="tablist"
          aria-label="Services"
          className="mt-10 flex flex-wrap justify-center gap-2 sm:mt-12"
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
              {/*
                The intake side runs on the bridge tones rather than plain
                white-alpha: what the client hands over arrives cool, and what
                comes back leaves gold. The two sides of the diagram now differ
                in hue as well as in direction, which is the fastest way to
                read which is which.
              */}
              <linearGradient id={`flow-in-${uid}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--sea)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--sea)" stopOpacity="0.75" />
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
                  <path d={d} stroke="var(--sea)" strokeOpacity="0.85" pathLength={1} className="flow-pulse" style={{ animationDelay: `${i * 700}ms` }} />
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
          {/*
            The phone rendering is a flow, not three lists.

            It used to be a heading, some bullets, two cards and more bullets —
            everything the diagram says, with none of what the diagram shows.
            Nothing connected to anything, so the one idea worth carrying to a
            small screen, that the work moves through a person, was the idea
            that got dropped.

            A single spine runs the height of the column and every item hangs
            off it, so the eye follows one path from what you hand over to what
            comes back. The review is drawn as a branch feeding up into the
            bookkeeper rather than as a stage in the middle, which is the same
            relationship the desktop diagram draws.
          */}
          <div className="relative pl-7 md:hidden">
            <span
              className="absolute top-3 bottom-3 left-[7px] w-px bg-primary-foreground/20"
              aria-hidden
            />

            <FlowStage eyebrow="You hand over" items={service.inputs} />

            <div className="relative my-5">
              <FlowNodeCard {...serviceFlowSpine[0]} accent />

              {/*
                The review, attached under the hub it reports into. The arrow
                is the whole point: it points up, because the CPA hands back to
                your bookkeeper rather than passing the work along.
              */}
              <div className="relative mt-3 pl-5">
                <span
                  className="absolute top-0 left-[7px] h-6 w-px bg-primary-foreground/25"
                  aria-hidden
                />
                <ArrowUp
                  className="absolute top-0 left-[2px] h-3 w-3 text-accent"
                  aria-hidden
                />
                <FlowNodeCard {...serviceFlowSpine[1]} />
              </div>
            </div>

            <FlowStage eyebrow="You get back" items={service.outputs} tone="accent" />
          </div>

          {/*
            The service's own promise, and the way through to its page.

            This is what the separate services band used to carry. Running both
            put the same seven names on the page twice, a screen apart — once
            as a picker and once as a list — so the list folded in here, where
            the reader has already chosen which service they care about.
          */}
          <div className="rule-ink mt-10 flex flex-col gap-5 pt-8 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
            <p className="font-display text-pretty text-xl text-balance text-primary-foreground sm:text-2xl">
              {detail?.tagline ?? service.outputs[0]}
            </p>
            {detail ? (
              <Button asChild variant="quiet-ink" size="cta" className="shrink-0">
                <Link href={servicePath(detail.slug)}>
                  <span className="whitespace-nowrap">{detail.title} in detail</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : null}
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
      {/*
        Sized to match the diagram's own column heads. The desktop labels were
        enlarged to 17px semibold; leaving this rendering on the 11px `.eyebrow`
        would have fixed the problem on one breakpoint only.
      */}
      <p className="font-display text-base font-semibold tracking-[0.08em] text-primary-foreground/90 uppercase">
        {eyebrow}
      </p>
      <ul role="list" className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              "relative flex items-start text-base leading-snug",
              tone === "accent"
                ? "text-primary-foreground"
                : "text-primary-foreground/80"
            )}
          >
            {/*
              The node sits ON the spine, not beside the text — it is placed
              against the column's own left edge so every dot lines up on the
              one vertical whatever the label wraps to.
            */}
            <span
              className={cn(
                "absolute top-[0.55rem] -left-[1.55rem] h-2 w-2 shrink-0 rounded-full ring-4",
                tone === "accent"
                  ? "bg-accent ring-[color:var(--return-ground)]"
                  : "bg-primary-foreground/50 ring-[color:var(--return-ground)]"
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

function FlowNodeCard({
  title,
  body,
  accent,
}: {
  title: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div className="relative">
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
