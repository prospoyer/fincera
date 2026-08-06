# Design System — Fincera

## Visual Theme

Light institutional finance. A **cool off-white paper** surface carries the
logo's palette: **navy** (`primary`) is the authority colour for headlines,
labels, icons and marks; **gold** (`accent`) is the spark, reserved for fills
(CTAs, badges, checks, the typing caret) and star ratings. Warmth lives in the
gold and in the photography — never in the body surface.

Rhythm comes from **value, not extra hues**: paper → navy wash → deep ink.
There are no cream, sand, mint or clay bands; those were off-brand and were
removed.

## Colour (OKLCH)

| Role | Token | Value | sRGB |
|------|-------|-------|------|
| Paper / background | `--paper`, `--background` | `oklch(0.982 0.004 245)` | `247,249,252` |
| Band tint | `--wash` | `oklch(0.955 0.008 245)` | `236,241,245` |
| Band tint, deeper | `--wash-deep` | `oklch(0.928 0.014 243)` | `224,233,240` |
| Deep surface | `--ink` | `oklch(0.205 0.038 238)` | `4,25,38` |
| Surface | `--card` | `oklch(1 0 0)` | white |
| Ink / body | `--foreground` | `oklch(0.21 0.035 240)` | |
| Navy (brand) | `--primary` | `oklch(0.38 0.088 238)` | `0,72,107` |
| Gold (accent) | `--accent` | `oklch(0.79 0.155 78)` | `240,172,39` |
| Navy on gold fill | `--accent-foreground` | `oklch(0.23 0.05 245)` | |
| Muted text | `--muted-foreground` | `oklch(0.475 0.032 238)` | |
| Border | `--border` | `oklch(0.28 0.05 240 / 14%)` | |

**Contrast rule:** gold is a fill/mark colour on light, never body or label
text. Text-weight gold only appears on an ink surface. Paper→ink is 17:1.

`.surface-ink-deep` adds two radial washes over `--ink` for the hero stat band,
the questions band and the closing CTA.

## Typography

| Role | Family | Usage |
|------|--------|-------|
| Display + body | Plus Jakarta Sans | Everything. Weight and optical size separate the roles, not a second face. |
| Data | Space Mono | Figures only — prices, phone, review counts, step numbers. |

**Mono is for measurement, not costume.** `.font-mono-stat` is correct for a
price or a rating; it is wrong for a label, a heading or a nav item.

Scale: `.display-xl` `clamp(2.125rem, 5vw + 0.5rem, 4.5rem)` / lh 1.02 /
tracking -0.035em. `.display-lg`, `.display-md` step down from there. Body
1rem/1.6, measure capped with local `max-w-*` (≈45–70ch).

## Components

- **Buttons:** fully round. `gold` is the primary CTA (gold fill, navy text);
  `quiet` is the outline secondary; `ink` and `quiet-ink` are their versions on
  dark bands. Sizes `cta` (h-12) and `cta-lg`.
- **Cards (`.tile`):** near-square, 3px radius, hairline border. The squareness
  is deliberate — it contrasts with the pill buttons. Never nest cards.
- **`.card-lift`:** the hover treatment. A 4px rise, a shadow with real offset
  and blur, and a 2px gold rule that wipes in from the left. No scale
  transform; it resamples text.
- **Emphasis:** the highlighted pricing tier inverts to ink rather than
  collecting a badge, a glow and a border.

## Motion

- Easing: `--ease-expo-out` `cubic-bezier(0.16, 1, 0.3, 1)`. No bounce or
  elastic curves anywhere.
- **One authored moment:** the hero headline's second line types, rests,
  deletes and rotates (`RotatingHeadline`). Nothing else on the page competes
  with it.
- Lists and grids stagger in via `StaggerChildren` (70ms steps). Section
  headings and prose do **not** animate — an identical entrance on every
  section is the thing to avoid.
- `Reveal` arms itself from an effect, so content is visible if JS never runs.
- `prefers-reduced-motion: reduce` → the headline renders its first phrase
  statically and no timer is scheduled; marquees and staggers stop.

## Imagery

Architectural / office photography, held square-cornered, with the honest
"what lands in your inbox" card overlapping its lower-left so the two read as
one composition. Alt text describes the scene specifically.

## Layout

- Content rail `max-w-[100rem]` with fluid padding (`px-4` → `2xl:px-20`).
- Narrow prose pages `max-w-3xl`.
- Marquees: the track animates by -50%, so **half the track must exceed the
  widest viewport** or the loop gaps. Credentials use 6 copies, the software
  rail 4.

## Bans

These are settled decisions, not preferences:

1. **No kicker or eyebrow above a heading.** The heading carries itself.
   `.eyebrow` survives only as a data/column label (footer headings, "The
   problem / What we built / The result") and is sans, never mono.
2. **No fake metrics or dashboard cosplay.** No invented figures, live-looking
   snapshots, sparklines or status pills standing in for a real system.
3. **No cream/sand/warm body tint** and no off-brand hues in bands.
4. **No decorative 01/02/03** unless the sequence itself is the information
   (onboarding steps qualify; a list of pillars does not).
5. **No repeated identical card grids** as the page's whole structure.
