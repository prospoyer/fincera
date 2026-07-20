# Design System — Fincera

## Visual Theme

Light institutional finance: a cool off-white paper surface carrying the logo's palette. **Navy** (`primary`) is the authority color — headlines, eyebrows, labels, icons, brand marks. **Gold** (`accent`) is the spark, reserved for *fills* (CTAs, badges, dots, the accent bar) and star ratings — never small body/label text, where it fails contrast on light. Warmth lives in the gold accents and imagery, not the background.

## Color Palette (OKLCH)

| Role | Token | Value |
|------|-------|-------|
| Background | `--background` | `oklch(0.985 0.003 245)` (cool off-white) |
| Surface | `--card` | `oklch(1 0 0)` (white) |
| Ink | `--foreground` | `oklch(0.24 0.03 250)` (deep navy) |
| Navy (brand) | `--primary` | `oklch(0.4 0.082 248)` |
| Gold (accent) | `--accent` | `oklch(0.8 0.145 85)` |
| Navy on gold fill | `--accent-foreground` | `oklch(0.26 0.045 255)` |
| Muted text | `--muted-foreground` | `oklch(0.46 0.03 250)` |
| Border | `--border` | `oklch(0.3 0.04 250 / 12%)` (navy alpha) |

**Contrast rule:** gold is a fill/mark color on light, not a text color. Anything that reads as text or an icon-label uses navy (`text-primary`) or ink (`text-foreground`); gold text only appears on a navy surface (e.g. the hero overlay card).

**Logo:** `/public/brand/logo.png` — navy F mark + FINCERA wordmark / gold ACCOUNTING. Reads cleanly on the off-white body.

## Typography

| Role | Family | Usage |
|------|--------|-------|
| Display | Montserrat | Headlines — matches logo geometry |
| Body | Figtree | Paragraphs, UI |
| Data | JetBrains Mono | Stats, phone numbers |

**Scale:** Body 1rem/1.6. Display h1 `clamp(2.75rem, 5vw, 4.5rem)` / line-height 1.05 / letter-spacing -0.03em max. h2 `clamp(2rem, 3.5vw, 3rem)`.

## Components

- **Buttons:** Rounded-full primary CTA is a gold fill with navy text; outline secondary uses a navy-alpha border on the off-white surface.
- **Cards:** Use sparingly. Prefer open sections with borders/dividers over nested card stacks. White cards lift off the off-white body; a `bg-muted`/`bg-card` tint marks sunken bands for rhythm.
- **Section cadence:** No uppercase tracked eyebrow on every section. Page-level intro only on inner routes.

## Motion

- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out expo)
- Hero: single orchestrated entrance on load
- Scroll: stagger only for list items (testimonials, services grid)—not every section
- `@media (prefers-reduced-motion: reduce)`: disable transforms; opacity-only or instant

## Imagery

- Hero: large architectural/office photography held in a rounded, bordered panel beside the headline (dark photo reads as premium contrast against the off-white page), with a navy glass card overlaying the image bottom.
- Alt text describes scene specifically

## Layout

- Max content width: 100rem (~1600px) with fluid side padding (`px-5` → `2xl:px-20`)
- Narrow prose pages: `max-w-3xl`
- Body measure still capped with local `max-w-*` on paragraphs (≈45–65ch)
