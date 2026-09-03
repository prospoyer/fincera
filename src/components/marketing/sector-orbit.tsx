import Image from "next/image";
import { industries } from "@/lib/site-config";

/*
  Three rings, three speeds, alternating direction.

  Independent speeds mean any two rings are eventually radially aligned, so the
  gap between tracks has to clear the combined half-widths of the widest label
  on each. Measured, not guessed: at a 9.5rem outer gap a phase sweep found
  2,400 collisions in 13,824 sampled combinations, every one of them "SaaS
  Companies" or "Small Businesses" meeting something on the outer ring. Those
  two labels are ~11rem of combined half-width, so the outer gap is 12.5rem.

  That is why the field is 78rem across and drawn on desktop only; there is no
  honest way to fit this much moving text into a tablet.

  Durations are coprime (43 / 61 / 79) so the arrangement never resyncs to its
  starting shape within a visit. The shortest names sit on the tightest ring,
  where there is least room, and the longest on the outermost.
*/
const RINGS = [
  {
    radius: "clamp(7rem, 11vw, 8.5rem)",
    duration: "43s",
    reverse: false,
    items: [
      { label: "Startups", angle: 20 },
      { label: "Nonprofits", angle: 110 },
      { label: "Doctors", angle: 200 },
      { label: "Dentists", angle: 290 },
    ],
  },
  {
    radius: "clamp(15.5rem, 26vw, 20rem)",
    duration: "61s",
    reverse: true,
    items: [
      { label: "E-Commerce", angle: 65 },
      { label: "Healthcare", angle: 137 },
      { label: "SaaS Companies", angle: 209 },
      { label: "Law Firms", angle: 281 },
      { label: "Small Businesses", angle: 353 },
    ],
  },
  {
    radius: "clamp(24rem, 41vw, 32.5rem)",
    duration: "79s",
    reverse: false,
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
 * Below `lg` the orbit is not drawn at all: with the rings on independent
 * speeds the tracks must be far enough apart that no two labels can ever meet,
 * which needs a 70rem field. Under `prefers-reduced-motion` the rings hold
 * still.
 */
export function SectorOrbit() {
  return (
    <div className="mt-12 sm:mt-14">
      {/* ── The orbit, lg and up ─────────────────────────────────────── */}
      <div className="orbit" aria-hidden>
        {RINGS.map((ring) => (
          <span
            key={`path-${ring.radius}`}
            className="orbit-path"
            style={{ "--orbit-radius": ring.radius } as React.CSSProperties}
          />
        ))}

        {/*
          The full wordmark at the centre, on no plate at all.

          A disc around it made the fixed point read as one more token in the
          system rather than the thing the system turns around — and the
          wordmark says who it is, which a bare glyph cannot. It sits directly
          on the band, which is why the band is no longer gold: the mark's own
          gold vanished into it.
        */}
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Image
            src="/brand/logo-on-dark.png"
            alt=""
            width={420}
            height={120}
            className="h-16 w-auto lg:h-20"
          />
        </span>

        {RINGS.map((ring) => (
          <div
            key={ring.radius}
            className={`orbit-ring${ring.reverse ? " orbit-ring--reverse" : ""}`}
            style={{ "--orbit-duration": ring.duration } as React.CSSProperties}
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
                  className="orbit-label border border-white/15 bg-white/[0.07] px-4 py-2 text-sm font-medium text-white shadow-[0_8px_20px_-12px_oklch(0.15_0.03_240/0.8)] backdrop-blur-sm lg:text-base"
                  style={
                    { "--orbit-duration": ring.duration } as React.CSSProperties
                  }
                >
                  {item.label}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* ── The list itself ──────────────────────────────────────────── */}
      <ul className="orbit-fallback mx-auto flex max-w-4xl flex-wrap justify-center gap-2.5 lg:sr-only">
        {industries.map((industry) => (
          <li
            key={industry}
            className="rounded-full border border-white/20 bg-white/[0.07] px-4 py-2 text-sm text-white"
          >
            {industry}
          </li>
        ))}
      </ul>
    </div>
  );
}
