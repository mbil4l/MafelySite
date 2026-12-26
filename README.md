# Mafely — Landing Page & Waitlist

Marketing site for [Mafely](https://mafely.com). Collects waitlist emails via a Cloudflare Pages Function backed by Supabase.

## Stack

- **Next.js 16** (App Router, static export to `dist/`) + **Tailwind CSS v4**
- **Cloudflare Pages** (hosting + Functions for the API endpoint)
- **Supabase** (waitlist email storage via service role key — server-side only)
- **Cloudflare Turnstile** (bot protection, verified server-side)

## Where things are

- `src/app/page.tsx` — the page and its copy
- `src/components/` — sections with behaviour: how it works, hobby type, waitlist form
- `src/screens/` — screenshots of the real app with sample people. Replace them when the app changes
- `src/lib/headlines.ts` — home page headlines. Each sign-up saves the first one the visitor saw; `supabase/headline-report.sql` ranks them
- `src/lib/hobby-type.ts` — hobby card rules, copied from the app's `features/onboarding/result.ts`
- `src/app/{privacy,terms,guidelines}/page.tsx` — the legal pages. They describe what the app really does, so update them, and their date, when the app's data, permissions or outside services change
- `functions/api/waitlist.ts` — the signup endpoint

## Required environment variables

Set these as **Cloudflare Pages secrets** in the dashboard (Settings → Environment variables). For local dev, copy `.dev.vars.example` to `.dev.vars` and fill in real values.

| Variable | Where | Notes |
|---|---|---|
| `SUPABASE_URL` | Pages secret | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Pages secret | **Never expose to the client** |
| `TURNSTILE_SECRET_KEY` | Pages secret | From Cloudflare Turnstile dashboard |
| `PUBLIC_TURNSTILE_SITE_KEY` | Pages env var (non-secret) | Read **at build time**. Without it nobody can join the waitlist. Redeploy after changing it |

`next.config.ts` puts `PUBLIC_TURNSTILE_SITE_KEY` into the browser bundle; all others stay server-only in the Pages Function.

## Supabase setup

Run `supabase/migrations/0001_waitlist_signups.sql` once against your project via the Supabase dashboard SQL editor or `supabase db push`.

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Work on the page (http://localhost:3000, no waitlist endpoint)
npm run dev

# 3. Or run it all, waitlist included (http://localhost:8788)
cp .dev.vars.example .dev.vars   # then fill in real values
PUBLIC_TURNSTILE_SITE_KEY=your-site-key npm run pages:dev

# Checks
npm test
npm run typecheck
```

For testing, Cloudflare publishes Turnstile keys that always pass: site key `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA`.

 The waitlist form at `/api/waitlist` runs in the Workers runtime exactly as it will in production.

## Deploy to Cloudflare Pages

**Option A — Git integration (recommended):**
1. Push to GitHub.
2. In Cloudflare Pages dashboard → Create project → Connect to Git.
3. Set build command: `npm run build`, output directory: `dist`.
4. **Leave the deploy command empty.** Do not use `wrangler deploy` — that is for Workers and will fail or deploy without your `dist` assets (CSS/JS 404).
5. Set **Node.js version** to **22** (Environment variables → `NODE_VERSION=22`, or rely on the repo’s `.node-version` file).
6. Add all environment variables/secrets in Settings → Environment variables.
7. Every push to `main` auto-deploys.

**Option B — Wrangler CLI:**
```bash
npm run deploy
# equivalent to: npm run build && wrangler pages deploy
```

### CSS / assets not loading?

In the Cloudflare dashboard, confirm:

| Setting | Correct value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Deploy command | *(empty)* |
| Project type | **Pages** (not Workers) |

Then hard-refresh the site (Ctrl+Shift+R). In DevTools → Network, `/_next/static/chunks/*.css` should return **200** with `Content-Type: text/css`.

If the deploy command is set to `npx wrangler deploy`, remove it or replace with `npm run deploy` — otherwise static assets in `dist/_next/` never get uploaded.

## Post-deploy checklist

- [ ] Optional: turn on Web Analytics in the Pages project (Metrics tab). It needs no code; mention it on `/privacy` if you do
- [ ] Configure Cloudflare rate limiting rule in the Pages dashboard for `/api/waitlist` (recommended: 5 req/min per IP)
- [ ] Join the waitlist with a real address. Turnstile stays hidden unless Cloudflare wants a click
- [ ] Test duplicate email → friendly "already on the list" message
- [ ] Attach custom domain `mafely.com` via Cloudflare DNS → Pages custom domain
