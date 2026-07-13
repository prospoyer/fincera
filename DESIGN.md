# Design System — Fincera

## Visual Theme

Committed brand on pure black. **Teal** (`primary`) for Fincera identity; **gold** (`accent`) for ACCOUNTING line, CTAs, and highlights.

## Color Palette (OKLCH)

| Role | Token | Value |
|------|-------|-------|
| Background | `--background` | `oklch(0.08 0 0)` |
| Surface | `--card` | `oklch(0.13 0.02 218)` |
| Ink | `--foreground` | `oklch(0.96 0.005 95)` |
| Teal (brand) | `--primary` | `oklch(0.56 0.072 218)` |
| Gold (accent) | `--accent` | `oklch(0.86 0.15 95)` |
| Gold on fill | `--accent-foreground` | `oklch(0.22 0.05 95)` |
| Muted text | `--muted-foreground` | `oklch(0.72 0.02 218)` |

**Logo:** `/public/brand/logo.png` — teal F mark + FINCERA / gold ACCOUNTING on black.

## Typography

| Role | Family | Usage |
|------|--------|-------|
| Display | Montserrat | Headlines — matches logo geometry |
| Body | Figtree | Paragraphs, UI |
| Data | JetBrains Mono | Stats, phone numbers |

**Scale:** Body 1rem/1.6. Display h1 `clamp(2.75rem, 5vw, 4.5rem)` / line-height 1.05 / letter-spacing -0.03em max. h2 `clamp(2rem, 3.5vw, 3rem)`.

## Components

- **Buttons:** Rounded-full primary with white text on copper fill; outline secondary on dark surface.
- **Cards:** Use sparingly. Prefer open sections with borders/dividers over nested card stacks.
- **Section cadence:** No uppercase tracked eyebrow on every section. Page-level intro only on inner routes.

## Motion

- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out expo)
- Hero: single orchestrated entrance on load
- Scroll: stagger only for list items (testimonials, services grid)—not every section
- `@media (prefers-reduced-motion: reduce)`: disable transforms; opacity-only or instant

## Imagery

- Hero: full-bleed or large architectural/office photography (Unsplash verified)
- Alt text describes scene specifically

## Layout

- Max content width: 100rem (~1600px) with fluid side padding (`px-5` → `2xl:px-20`)
- Narrow prose pages: `max-w-3xl`
- Body measure still capped with local `max-w-*` on paragraphs (≈45–65ch)
