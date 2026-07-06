# Southern True Digital — Client Portal

Secure, invitation-only client onboarding portal. Next.js 14 + Supabase (magic-link auth, step-up
verification, Postgres with Row Level Security, private file storage). Lives at
`portal.southerntruedigital.com` alongside the WordPress site.

## Publish checklist (~15 minutes)

1. **Supabase** — create a project at supabase.com, then:
   - SQL Editor → paste and run `supabase/schema.sql`.
   - Authentication → Providers → Email: enabled. Authentication → Settings: **disable new user signups** (invite-only).
   - Authentication → URL Configuration → Site URL: `https://portal.southerntruedigital.com`; add `https://portal.southerntruedigital.com/auth/callback` to redirect URLs.
2. **GitHub** — push this folder to a new private repo.
3. **Vercel** — import the repo; add env vars from `.env.example` (Project Settings → Environment Variables): your Supabase URL, anon key, and `NEXT_PUBLIC_SITE_URL`.
4. **DNS** — where southerntruedigital.com is registered, add: `CNAME  portal → cname.vercel-dns.com`. Add `portal.southerntruedigital.com` as a domain in Vercel. HTTPS is automatic.
5. **WordPress** — point a "Client Portal" menu button at `https://portal.southerntruedigital.com`.

## Inviting a client
Supabase Dashboard → Authentication → Users → **Invite user**. They get the secure, expiring invite
email; a `clients` profile row is created automatically. No one can self-register.

## Before going live
- Replace the placeholder full-agreement text in `app/(portal)/contract/page.jsx` with your reviewed contract.
- Optional: wire the support form to Resend (free) instead of the mailto fallback.
- Optional: swap landing photos in `app/page.jsx` for your own shots (currently pulled from your site).

## Local development
```
npm install
cp .env.example .env.local   # fill in Supabase values
npm run dev
```
