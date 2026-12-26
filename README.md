# Tech Solutions — Next.js sample

A simple, free-tier test project: a Tech Solutions landing page with a
contact form, built with **Next.js** (App Router), ready for **Supabase**
storage and **Vercel** preview/production deployment. No paid services
are required.

## What is included

- `app/page.js` — landing page (services) + contact form
- `app/api/contact/route.js` — validates the form; saves to Supabase when
  configured, otherwise confirms receipt in preview mode
- `lib/supabase.js` — server-side Supabase client helper
- `supabase/schema.sql` — `contact_messages` table to run in Supabase
- `.env.example` — the environment variable names to set

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Connect Supabase (free tier)

1. Create a free project at supabase.com.
2. In the SQL editor, run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local` and fill in the project URL, anon
   key and service-role key (Project Settings → API). Never commit real keys.

## Deploy on Vercel (free Hobby plan)

1. Import this GitHub repository in Vercel (framework preset: Next.js).
2. Add the same environment variables in Project → Settings →
   Environment Variables (optional for a preview test).
3. Deploy. Every push to `main` redeploys; pull requests get preview URLs.

Without Supabase keys the deployed form still works as a test: it returns
“Test received in preview mode”. With keys set, messages are stored in
the `contact_messages` table.
