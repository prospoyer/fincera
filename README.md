# Fincera Accounting

Modern marketing website for [Fincera Accounting Services](https://finceraaccounting.com) — built with Next.js App Router, shadcn/ui, and a distinctive editorial finance aesthetic.

## Stack

- **Next.js 16** (App Router, React Server Components)
- **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui**
- **Framer Motion** (client-side scroll reveals)
- **Zod** + **React Hook Form** (contact form on `/book`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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
- `/about` — Team & company story
- `/book` — Consultation request form

## Deployment

Configured for static export compatibility. EC2 deployment can use `npm run build && npm run start` behind nginx, or `output: 'export'` for pure static hosting.

## Roadmap

- [ ] Calendly embed on `/book`
- [ ] `/tools` hub with calculators (burn rate, cash flow)
- [ ] MDX insights/blog migration
- [ ] CMS integration (Sanity/Payload)
