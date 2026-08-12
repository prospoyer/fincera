import Image from "next/image";
import { statLine, trustLanes, type TrustLane } from "@/lib/site-config";
import { SiteShell } from "@/components/marketing/site-shell";
import { cn } from "@/lib/utils";

/*
  The track animates by -50%, so half of it must be wider than the widest
  viewport or the loop shows a gap before it repeats. Three copies of the
  shortest lane (six items) clears 1920.
*/
const COPIES = 3;

/**
 * Certifications and the software we work inside — one section, three lanes.
 *
 * This replaces four separate bands that each made a version of the same
 * claim: a credentials strip under the hero, a platform wordmark rail
 * mid-page, a badge grid near the bottom, and a client rail. Four scroll
 * depths for one idea. Now it is one band, and the lanes run at different
 * speeds in alternating directions so the field reads as movement rather than
 * as a widget cycling.
 *
 * Marks only, no captions — the client asked for logos rather than names, and
 * a rail of wordmarks-plus-labels says everything twice. The names survive
 * where they matter: as `alt` text on each mark, and as a visually hidden list
 * per lane, so a screen reader and a crawler both get the full roster in
 * reading order. The animated copies are decorative duplicates and carry
 * neither.
 *
 * Nothing here moves layout. The lanes translate on the compositor and the
 * static fallback below `md`, and under `prefers-reduced-motion`, wraps
 * instead — so the section has a height before any animation starts.
 */
export function TrustLanesSection() {
  return (
    <section
      className="surface-wash-deep relative overflow-hidden border-y border-border py-14 sm:py-16 lg:py-20"
      aria-labelledby="trust-lanes-heading"
    >
      <SiteShell>
        <h2 id="trust-lanes-heading" className="sr-only">
          Certifications and the software we work in
        </h2>
        {/*
          The facts run inline inside a sentence rather than as a grid of
          oversized figures — same claims, without the metric-tile template.
        */}
        <p className="max-w-4xl font-display text-lg leading-relaxed text-ink/75 sm:text-xl lg:text-2xl">
          {statLine.map((part) =>
            part.strong ? (
              <strong key={part.text} className="font-semibold text-ink">
                {part.text}
              </strong>
            ) : (
              <span key={part.text}>{part.text}</span>
            )
          )}
        </p>
      </SiteShell>

      <div className="mt-12 flex flex-col gap-6 sm:mt-14 sm:gap-7">
        {trustLanes.map((lane) => (
          <Lane key={lane.id} lane={lane} />
        ))}
      </div>

      {/*
        The rails run full-bleed and fade at both edges, so a mark never
        appears to be cut off by the viewport.
      */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28"
        style={{
          background:
            "linear-gradient(to right, var(--wash-deep) 0%, transparent 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28"
        style={{
          background:
            "linear-gradient(to left, var(--wash-deep) 0%, transparent 100%)",
        }}
        aria-hidden
      />
    </section>
  );
}

function Lane({ lane }: { lane: TrustLane }) {
  return (
    <div>
      {/* The roster, for assistive tech and crawlers. */}
      <h3 className="sr-only">{lane.label}</h3>
      <ul className="sr-only">
        {lane.items.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>

      {/* Static wrap for reduced motion and narrow screens. */}
      <SiteShell className="lane-static !justify-start gap-x-3 gap-y-3">
        {lane.items.map((item) => (
          <Mark key={item.name} item={item} />
        ))}
      </SiteShell>

      <div className="lane-animated overflow-hidden" aria-hidden>
        <ul
          className="lane-track flex w-max items-center gap-3"
          style={{
            animationDuration: `${lane.duration}s`,
            animationDirection: lane.reverse ? "reverse" : "normal",
          }}
        >
          {Array.from({ length: COPIES }).map((_, copy) =>
            lane.items.map((item) => (
              <li key={`${item.name}-${copy}`} className="shrink-0 list-none">
                <Mark item={item} decorative />
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

function Mark({
  item,
  decorative,
}: {
  item: TrustLane["items"][number];
  decorative?: boolean;
}) {
  return (
    <span className="tile flex h-16 w-40 shrink-0 items-center justify-center px-4 sm:h-[4.5rem] sm:w-48">
      {item.image ? (
        <Image
          src={item.image}
          alt={decorative ? "" : item.name}
          width={item.wide ? 150 : 56}
          height={56}
          className={cn(
            "w-auto object-contain",
            item.wide ? "h-7 max-w-[8.5rem]" : "h-10"
          )}
        />
      ) : (
        /*
          No logo file for this brand yet. A hand-drawn approximation of
          someone else's mark would be both inaccurate and a trademark
          problem, so the name is set as a wordmark until the real SVG lands.
        */
        <span className="font-display text-base font-medium whitespace-nowrap text-ink/65 sm:text-lg">
          {item.name}
        </span>
      )}
    </span>
  );
}
