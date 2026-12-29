# Margins

A calm, paper-like planner for students and working people: today and tomorrow pages, a weekly list, long-term goals, study and work plans, and roadmaps with curated sources. You can pick from 10 real colour palettes, 5 paper grids and draggable stickers.

## Run locally

```bash
npm install
npm run dev
```

## Accounts and data

- **Local mode (default):** accounts and data live in the browser's localStorage. It needs no setup, but data doesn't sync between devices.
- **Cloud mode:** create a free [Supabase](https://supabase.com) project, run `supabase/schema.sql` in its SQL editor, then set
  `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (in `.env.local` for dev, or as GitHub repo secrets for deploys).

## Deploy

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Stack

React 18, TypeScript, Vite, Framer Motion, React Router, Supabase (optional), lucide icons.
