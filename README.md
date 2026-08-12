# Fincera Accounting

Modern marketing website for [Fincera Accounting Services](https://finceraaccounting.com) — Next.js App Router, shadcn/ui, editorial finance aesthetic.

## Stack

- **Next.js 16** (App Router, React Server Components)
- **TypeScript** · **Tailwind CSS v4** · **shadcn/ui**
- **Zod** + **React Hook Form** (contact form on `/book`)
- **Resend** (transactional email) · **Calendly** (booking)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3010](http://localhost:3010) (port 3010 avoids conflicts with other local tools).

Copy `.env.example` → `.env.local` and fill in secrets.

## Project structure

```
src/
├── app/(marketing)/   # Public pages
├── components/        # UI, marketing sections, forms
└── lib/               # site-config, email, validations
docs/                  # DESIGN.md, PRODUCT.md (brand & tokens)
deploy/                # Caddy configs + deployment notes
scripts/               # EC2 provision & Docker deploy
public/                # Static assets (brand, badges, images)
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server on `:3010` |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `./scripts/docker-deploy.sh` | Deploy to AWS EC2 |

See [deploy/README.md](deploy/README.md) for full deployment guide.

## Design system

Tokens live in `src/app/globals.css` under `@theme inline` — that file is the
source of truth for colour, type scale and motion, not a prose document.

## Pages

`/` · `/services` · `/services/[slug]` · `/pricing` · `/about` · `/book` ·
`/resources` · legal pages

`/reviews`, `/faq` and `/tools` were folded into `/about#reviews`, `/#faq` and
`/#tools`; `next.config.ts` keeps permanent redirects for all of them.
