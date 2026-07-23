# Fincera Accounting

Modern marketing website for [Fincera Accounting Services](https://finceraaccounting.com) — built with Next.js App Router, shadcn/ui, and a distinctive editorial finance aesthetic.

## Stack

- **Next.js 16** (App Router, React Server Components)
- **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui**
- **Framer Motion** (client-side scroll reveals)
- **Zod** + **React Hook Form** (contact form on `/book`)

## Design system

This project uses [Impeccable](https://impeccable.style) for design vocabulary and anti-slop detection.

- `PRODUCT.md` — brand register, users, anti-references
- `DESIGN.md` — tokens, typography, motion rules
- `npx impeccable detect src/` — run before commits (44 deterministic rules)

Impeccable skill installed in `.cursor/skills/impeccable`. Use `/impeccable live` for in-browser variant iteration.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3010](http://localhost:3010).

Local dev uses port **3010** (not 3000 or 5000) to avoid conflicts with other tools.

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run start`| Serve production build   |
| `npm run lint` | Run ESLint               |

## Project structure

```
src/
├── app/
│   ├── (marketing)/     # Public pages with shared header/footer
│   ├── globals.css      # Design tokens & utilities
│   └── layout.tsx       # Root layout, fonts, metadata
├── components/
│   ├── forms/           # Client forms (Zod + RHF)
│   ├── marketing/       # Page sections (mostly RSC)
│   ├── motion/          # Client animation primitives
│   └── ui/              # shadcn/ui components
└── lib/
    ├── site-config.ts   # Content, nav, services, pricing
    └── validations/     # Zod schemas
```

## Pages

- `/` — Homepage
- `/services` — Service offerings
- `/pricing` — Pricing tiers
- `/about` — Founder & company story
- `/reviews` — Verified Google reviews
- `/faq` — Frequently asked questions
- `/book` — Consultation request + Calendly

## Deployment (Caddy)

```bash
npm run build
npm start          # listens on :3010

# In another terminal (or use scripts/deploy.sh on the server):
caddy run --config Caddyfile
```

`Caddyfile` proxies `finceraaccounting.com` → `localhost:3010` with automatic HTTPS.

Set `RESEND_API_KEY` in `.env.local` before production contact form email goes live.
