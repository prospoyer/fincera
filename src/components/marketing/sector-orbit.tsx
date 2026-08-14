import Image from "next/image";
import { industries } from "@/lib/site-config";

/*
  One speed, one direction — the field turns as a rigid system.

  Counter-rotating rings at different speeds looked better for about four
  seconds and then guaranteed collisions: with rings 7.5rem apart and labels up
  to 14rem wide, an outer label passes straight through an inner one every time
  their angles line up. No amount of spacing fixes that while the rings move
  relative to each other, short of a container twice the width of the page.

  Rotating everything together fixes it permanently. The relative arrangement
  is decided once, here, and never changes — so the layout can be verified
  across a full revolution and then trusted.

  Angles are hand-placed rather than evenly divided, so that a long name on one
  ring sits in the gap between two on the next rather than directly outside one.
*/
const DURATION = "88s";

const RINGS = [
  {
    radius: "clamp(5.5rem, 11vw, 7.5rem)",
    items: [
      { label: "Startups", angle: 20 },
      { label: "Nonprofits", angle: 110 },
      { label: "Doctors", angle: 200 },
      { label: "Dentists", angle: 290 },
    ],
  },
  {
    radius: "clamp(11.5rem, 23vw, 15rem)",
    items: [
      { label: "E-Commerce", angle: 65 },
      { label: "Healthcare", angle: 137 },
      { label: "SaaS Companies", angle: 209 },
      { label: "Law Firms", angle: 281 },
      { label: "Small Businesses", angle: 353 },
    ],
  },
  {
    radius: "clamp(17.5rem, 35vw, 22.5rem)",
    items: [
      { label: "Property Managers", angle: 40 },
      { label: "Real Estate Agents", angle: 112 },
      { label: "Construction Companies", angle: 184 },
      { label: "Insurance Agencies", angle: 256 },
      { label: "Independent Contractors", angle: 328 },
    ],
  },
] as const;

/*
  The rings are a hand-ordered split of `industries` — shortest names inside,
  longest outside — which means the two can drift apart. This catches that at
  build time in development rather than letting a sector added to the config
  quietly never appear in the orbit.
*/
if (process.env.NODE_ENV !== "production") {
  const inOrbit = RINGS.flatMap((ring) => ring.items.map((i) => i.label)).sort();
  const inConfig = [...industries].sort();
  if (inOrbit.join("|") !== inConfig.join("|")) {
    const missing = inConfig.filter((name) => !inOrbit.includes(name));
    const extra = inOrbit.filter((name) => !inConfig.includes(name as never));
    console.warn(
      `[sector-orbit] rings are out of sync with industries.${
        missing.length ? ` Missing from orbit: ${missing.join(", ")}.` : ""
      }${extra.length ? ` Not in config: ${extra.join(", ")}.` : ""}`
    );
  }
}

/**
 * The sectors, orbiting the mark.
 *
 * The list was fourteen pills in a wrapped block — accurate, and completely
 * inert. As an orbit the same content says something the block could not: all
 * of these revolve around one firm, and the firm is the fixed point.
 *
 * It stays a real `<ul>` of real text underneath. The orbit is an arrangement
 * of the list, not a replacement for it, so a screen reader gets all fourteen
 * names in source order and a crawler sees them as page content rather than as
 * animation. Every ring name is drawn from `industries`, and the ring split is
 * asserted against it at module load so a name added to the config can never
 * silently vanish from the orbit.
 *
 * Below `md` the orbit is not drawn at all: a 54rem field of fourteen labels
 * cannot survive a 375px viewport, and the wrapped list is the better read
 * there. Under `prefers-reduced-motion` the rings simply hold still.
 */
export function SectorOrbit() {
  return (
    <div className="mt-12 sm:mt-14">
      {/* ── The orbit, md and up ─────────────────────────────────────── */}
      <div className="orbit" aria-hidden>
        {RINGS.map((ring) => (
          <span
            key={`path-${ring.radius}`}
            className="orbit-path"
            style={{ "--orbit-radius": ring.radius } as React.CSSProperties}
          />
        ))}

        {/*
          The fixed point. White ground, because the mark is drawn in the
          brand's own navy and gold — on a navy disc the navy strokes
          disappeared into it and only the gold read.
        */}
        <span className="absolute top-1/2 left-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_22px_50px_-18px_oklch(0.21_0.035_240/0.5)] lg:h-36 lg:w-36">
          <Image
            src="/brand/mark-on-white.png"
            alt=""
            width={144}
            height={144}
            className="h-14 w-14 object-contain lg:h-20 lg:w-20"
          />
        </span>

        {RINGS.map((ring) => (
          <div
            key={ring.radius}
            className="orbit-ring"
            style={{ "--orbit-duration": DURATION } as React.CSSProperties}
          >
            {ring.items.map((item) => (
              <span
                key={item.label}
                className="orbit-item"
                style={
                  {
                    "--orbit-angle": `${item.angle}deg`,
                    "--orbit-radius": ring.radius,
                  } as React.CSSProperties
                }
              >
                <span
                  className="orbit-label bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white shadow-[0_8px_20px_-12px_oklch(0.21_0.035_240/0.7)] lg:text-base"
                  style={{ "--orbit-duration": DURATION } as React.CSSProperties}
                >
                  {item.label}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* ── The list itself ──────────────────────────────────────────── */}
      <ul className="orbit-fallback mx-auto flex max-w-4xl flex-wrap justify-center gap-2.5 md:sr-only">
        {industries.map((industry) => (
          <li
            key={industry}
            className="rounded-full border border-[var(--ink)]/25 bg-[var(--ink)]/[0.06] px-4 py-2 text-sm"
          >
            {industry}
          </li>
        ))}
      </ul>
    </div>
  );
}
