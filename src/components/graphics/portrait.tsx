import { cn } from "@/lib/utils";

/**
 * A drawn portrait, one per seat on the bench.
 *
 * Illustrated rather than photographed, and that is a deliberate limit rather
 * than a shortcut. Stock headshots are photographs of real people who do not
 * work here, which is a worse claim than an obvious drawing: nobody mistakes
 * these for the staff, and no real person's face is borrowed to stand in for
 * one. When actual headshots exist, `image` on the member replaces the whole
 * component and nothing else changes.
 *
 * Deliberately abstract. Features are reduced to the few shapes that carry a
 * person — the silhouette, the hair, the eyes, one line for the mouth — in the
 * same grammar as the step vignettes and Smokie: flat fills, one light stroke,
 * gold kept for accents. Rendering a detailed face at 112px would land in the
 * uncanny middle where a drawing is neither a diagram nor a likeness.
 *
 * Each portrait's ground is the member's own bridge tone, so the circle, the
 * hairline on the card and the figure's clothing are one colour decision seen
 * three times rather than three unrelated ones.
 *
 * Motion is the same idea as the cat's: a blink on a long cycle and a breath
 * under it, both on their own group and both `scale` only, so nothing here
 * touches layout. The four cycles are coprime and each portrait is offset from
 * its neighbours, so a row of four never blinks in unison — which is the one
 * thing that would make them read as a set of widgets instead of four people.
 * All of it sits behind `prefers-reduced-motion: no-preference`.
 */

/**
 * Skin, hair, beard and glasses, per seat.
 *
 * Ten combinations rather than ten drawings: four hair silhouettes crossed
 * with tone, facial hair and eyewear give every card a distinct figure without
 * ten hand-authored heads, and without any of them drifting out of the one
 * drawing style. Tones carry real spread across the range, because a row of
 * identically-coloured figures reads as one person repeated rather than as a
 * team.
 *
 * The order matches `team.members` in site-config: entry n draws seat n, so
 * reordering the bench means reordering this list with it.
 */
const FIGURES = [
  { skin: "oklch(0.68 0.06 60)", hair: "oklch(0.24 0.025 45)", style: 0, beard: false, glasses: false },
  { skin: "oklch(0.85 0.03 64)", hair: "oklch(0.42 0.05 66)", style: 0, beard: false, glasses: false },
  { skin: "oklch(0.82 0.028 60)", hair: "oklch(0.3 0.022 52)", style: 0, beard: false, glasses: true },
  { skin: "oklch(0.87 0.026 68)", hair: "oklch(0.6 0.07 74)", style: 3, beard: true, glasses: false },
  { skin: "oklch(0.71 0.055 58)", hair: "oklch(0.22 0.02 40)", style: 1, beard: false, glasses: false },
  { skin: "oklch(0.69 0.052 60)", hair: "oklch(0.21 0.02 40)", style: 1, beard: false, glasses: true },
  { skin: "oklch(0.58 0.06 55)", hair: "oklch(0.19 0.018 38)", style: 3, beard: true, glasses: false },
  { skin: "oklch(0.65 0.058 56)", hair: "oklch(0.3 0.035 48)", style: 0, beard: false, glasses: true },
  { skin: "oklch(0.74 0.05 62)", hair: "oklch(0.26 0.03 42)", style: 2, beard: false, glasses: false },
  { skin: "oklch(0.6 0.062 54)", hair: "oklch(0.23 0.024 44)", style: 3, beard: true, glasses: false },
] as const;

/** Blink cycle and its offset, per seat — coprime-ish so no two cards blink together. */
const BLINK_SECONDS = [6.7, 8.3, 7.1, 9.7, 7.9, 8.9, 6.1, 9.1, 7.3, 8.7] as const;
const BLINK_OFFSETS = [0, 1.9, 3.4, 0.8, 2.6, 4.1, 1.2, 3.1, 2.2, 4.6] as const;

/*
  The hair, which is most of what makes one portrait a different person from
  the next. Drawn as one filled shape behind the head plus, where the style
  needs it, a piece in front of it. Keyed by style rather than by seat, so the
  same silhouette can be reused under a different tone, beard or pair of
  glasses without the figures repeating.
*/
function Hair({ style, fill }: { style: number; fill: string }) {
  switch (style) {
    /* Cropped, with a defined side part. */
    case 0:
      return (
        <path
          d="M35 52c-1-16 10-27 25-27s26 11 25 27c-1-7-3-11-6-13-6 4-15 6-25 4-8-1.6-13-1-19 9Z"
          fill={fill}
        />
      );

    /* Long, falling behind the shoulders. */
    case 1:
      return (
        <>
          <path
            d="M31 58c-2-22 11-33 29-33s31 11 29 33c1 12-1 22-4 30-2-14-4-24-6-30 0-9-8-14-19-14s-19 5-19 14c-2 6-4 16-6 30-3-8-5-18-4-30Z"
            fill={fill}
          />
          <path
            d="M36 50c-1-15 9-25 24-25s25 10 24 25c-3-9-8-13-14-14-7 4-20 6-28 2-3 2-5 6-6 12Z"
            fill={fill}
          />
        </>
      );

    /* Gathered up, with the knot showing above the crown. */
    case 2:
      return (
        <>
          <circle cx="60" cy="20" r="8" fill={fill} />
          <path
            d="M35 52c-1-16 10-27 25-27s26 11 25 27c-2-9-5-14-9-16-5 3-27 3-32 0-4 2-7 7-9 16Z"
            fill={fill}
          />
        </>
      );

    /* Full and rounded, sitting wide of the skull. */
    default:
      return (
        <path
          d="M60 17c17 0 29 11 29 25 0 6-2 11-5 14-1-9-4-14-8-16-6 4-26 4-32 0-4 2-7 7-8 16-3-3-5-8-5-14 0-14 12-25 29-25Z"
          fill={fill}
        />
      );
  }
}

export function Portrait({
  index,
  tint,
  className,
}: {
  /** Which seat. Selects the figure and offsets the blink. */
  index: number;
  /** The member's bridge tone. Grounds the circle and colours the shirt. */
  tint: string;
  className?: string;
}) {
  const figure = FIGURES[index % FIGURES.length]!;
  const id = `portrait-${index}`;

  /*
    Coprime seconds, and a start offset per seat. Set inline rather than in
    `globals.css` because they are per-portrait values, and four near-identical
    rules is exactly the thing the stylesheet should not accumulate.
  */
  const blink = BLINK_SECONDS[index % BLINK_SECONDS.length]!;
  const delay = BLINK_OFFSETS[index % BLINK_OFFSETS.length]!;

  return (
    <svg
      viewBox="0 0 120 120"
      /*
        Decorative. The name and the role are written beside every portrait, so
        announcing the drawing as well reads the same two facts twice.
      */
      aria-hidden="true"
      focusable="false"
      className={cn("portrait h-full w-full", className)}
    >
      <defs>
        {/* The seat's own tone, lit from the top-left and settling to ink. */}
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0.6" y2="1">
          <stop
            offset="0%"
            stopColor={`color-mix(in oklch, ${tint}, white 22%)`}
          />
          <stop offset="100%" stopColor={`color-mix(in oklch, ${tint}, var(--ink) 55%)`} />
        </linearGradient>
        {/* Keeps the shoulders inside the circle without a second clip path. */}
        <clipPath id={`${id}-clip`}>
          <circle cx="60" cy="60" r="60" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id}-clip)`}>
        <circle cx="60" cy="60" r="60" fill={`url(#${id}-ground)`} />

        <g
          className="portrait-figure"
          style={{ animationDelay: `${delay}s` }}
        >
          {/* Shoulders, in the seat's tone so the shirt belongs to the ground. */}
          <path
            d="M60 88c19 0 34 12 37 32H23c3-20 18-32 37-32Z"
            fill={`color-mix(in oklch, ${tint}, var(--ink) 32%)`}
          />
          {/* Collar. One stroke, the same weight the vignettes use. */}
          <path
            d="M50 91c3 5 7 8 10 8s7-3 10-8"
            fill="none"
            stroke="oklch(1 0 0 / 0.28)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Neck, then the head over it. */}
          <path d="M53 74h14v14a7 7 0 0 1-14 0Z" fill={figure.skin} />
          <ellipse cx="60" cy="54" rx="21" ry="24" fill={figure.skin} />
          {/* Ears. */}
          <ellipse cx="39.5" cy="56" rx="3.2" ry="4.5" fill={figure.skin} />
          <ellipse cx="80.5" cy="56" rx="3.2" ry="4.5" fill={figure.skin} />

          {/*
            The beard sits under the hair and over the jaw, so the hairline
            still reads as the topmost shape on the head.
          */}
          {figure.beard ? (
            <path
              d="M39.5 55c0 14 9 23 20.5 23s20.5-9 20.5-23c0 8-4 12-8 13-3 4-7 6-12.5 6s-9.5-2-12.5-6c-4-1-8-5-8-13Z"
              fill={figure.hair}
            />
          ) : null}

          <Hair style={figure.style} fill={figure.hair} />

          {/*
            Eyes. Their own group so the blink squashes them about their own
            centre and nothing else on the face moves with it.
          */}
          <g
            className="portrait-eyes"
            style={{
              animationDuration: `${blink}s`,
              animationDelay: `${delay}s`,
            }}
          >
            <ellipse cx="52" cy="55" rx="2.4" ry="2.9" fill="oklch(0.18 0.03 240)" />
            <ellipse cx="68" cy="55" rx="2.4" ry="2.9" fill="oklch(0.18 0.03 240)" />
          </g>

          {/* One line for the mouth. Anything more becomes an expression. */}
          <path
            d="M55.5 65.5c2.5 2 6.5 2 9 0"
            fill="none"
            stroke="oklch(0.3 0.05 40 / 0.55)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {figure.glasses ? (
            <g
              fill="none"
              stroke="oklch(0.79 0.155 78 / 0.85)"
              strokeWidth="1.6"
            >
              <circle cx="52" cy="55" r="7" />
              <circle cx="68" cy="55" r="7" />
              <path d="M59 55h2" strokeLinecap="round" />
              <path d="M45 54.5h-4M79 54.5h4" strokeLinecap="round" />
            </g>
          ) : null}
        </g>
      </g>
    </svg>
  );
}
