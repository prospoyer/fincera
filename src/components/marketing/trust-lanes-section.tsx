import Image from "next/image";
import { trustLanes, type TrustLane } from "@/lib/site-config";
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
    /*
      The rails sit on the hero's own ground rather than on a pale band below
      it. `surface-return` carries the same 44px ruling at
      `background-attachment: fixed`, which is what keeps this band's grid in
      phase with the hero's across the seam — the two read as one navy sheet
      that happens to have the marks at the bottom of it, instead of as a hero
      and then a separate logo strip.
    */
    <section
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20"
      aria-labelledby="trust-lanes-heading"
    >
      <SiteShell>
        <h2 id="trust-lanes-heading" className="sr-only">
          Certifications and the software we work in
        </h2>
      </SiteShell>

      {/*
        The rails run full-bleed and fade at both edges, so a mark never appears
        to be cut off by the viewport.

        Masked rather than covered by two gradient overlays. The overlays had to
        be painted in the band's own ground colour, and the ground is now a
        gradient that changes down the stack — so a solid-colour fade matched at
        exactly one scroll position and banded everywhere else. A mask removes
        the pixels instead of painting over them, which is correct against any
        ground.
      */}
      <div className="marquee-mask flex flex-col gap-6 sm:gap-7">
        {trustLanes.map((lane) => (
          <Lane key={lane.id} lane={lane} />
        ))}
      </div>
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
  /*
    No box. The marks run bare on the band, which is what a logo rail is for —
    a grid of identical bordered cells turned nine different brands into nine
    instances of one component and read as a spec sheet.
  */
  return (
    <span className="flex h-16 shrink-0 items-center justify-center px-6 sm:h-[4.5rem] sm:px-9">
      {item.image ? (
        /*
          Every mark is knocked out to white.

          `brightness(0)` crushes each logo to solid black whatever its own
          colours are, and `invert(1)` flips that to white — so a navy CPA
          seal, an orange Dext and a four-colour Google all arrive at the same
          value. That is the point: on a dark rail, marks in their brand
          colours compete with each other and with the page, and the ones that
          are dark to begin with disappear. A single-value treatment is also
          what most brand guidelines offer for use on a coloured ground.
        */
        <Image
          src={item.image}
          alt={decorative ? "" : item.name}
          width={item.wide ? 150 : 56}
          height={56}
          className={cn(
            "w-auto object-contain opacity-75 brightness-0 invert transition-opacity duration-300 hover:opacity-100",
            item.wide ? "h-7 max-w-[8.5rem]" : "h-10"
          )}
        />
      ) : (
        /*
          No logo file for this brand yet. A hand-drawn approximation of
          someone else's mark would be both inaccurate and a trademark
          problem, so the name is set as a wordmark until the real SVG lands.
        */
        <span className="font-display text-base font-medium whitespace-nowrap text-white/70 sm:text-lg">
          {item.name}
        </span>
      )}
    </span>
  );
}
