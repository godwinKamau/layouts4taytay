# Top-Tier Scholar Systems — Landing Page Designs

Five distinct, fully built landing-page designs for client review.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/design`.

| Route | What you get |
|-------|----------------|
| `/design` | Gallery of all 5 designs |
| `/design/1` | The Ivy Editorial |
| `/design/2` | The Modern Institution |
| `/design/3` | Warm & Culturally Relevant |
| `/design/4` | Dark Prestige |
| `/design/5` | The Data-Driven Coach |

## Editing content

All shared copy lives in [`lib/content.ts`](lib/content.ts). Search the repo for `TODO:` to find placeholders (phone, email, logo, guarantee copy, media).

## Logo

Drop the real asset at `public/logo.png`, then set `LOGO_AVAILABLE = true` in [`components/shared/Logo.tsx`](components/shared/Logo.tsx).
