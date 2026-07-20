# Mafely — Landing Page & Waitlist

Marketing site for [Mafely](https://mafely.com). Collects waitlist emails via a Cloudflare Pages Function backed by Supabase.

## Stack

- **Astro** (static output) + **Tailwind CSS v4**
- **Cloudflare Pages** (hosting + Functions for the API endpoint)
- **Supabase** (waitlist email storage via service role key — server-side only)
- **Cloudflare Turnstile** (bot protection, verified server-side)
- **Cloudflare Web Analytics** (privacy-friendly, no cookie banner)

## Required environment variables

Set these as **Cloudflare Pages secrets** in the dashboard (Settings → Environment variables). For local dev, copy `.dev.vars.example` to `.dev.vars` and fill in real values.

| Variable | Where | Notes |
|---|---|---|
| `SUPABASE_URL` | Pages secret | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Pages secret | **Never expose to the client** |
| `TURNSTILE_SECRET_KEY` | Pages secret | From Cloudflare Turnstile dashboard |
| `PUBLIC_TURNSTILE_SITE_KEY` | Pages env var (non-secret) | Rendered into the client HTML |

`PUBLIC_` prefix tells Astro it's safe to inline into the build; all others stay server-only in the Pages Function.

## Supabase setup

Run `supabase/migrations/0001_waitlist_signups.sql` once against your project via the Supabase dashboard SQL editor or `supabase db push`.

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Copy and fill env vars
cp .dev.vars.example .dev.vars
# Edit .dev.vars with real values

# 3. Build Astro
npm run build

# 4. Serve with Wrangler (runs Pages Functions locally)
npx wrangler pages dev ./dist
```

The site will be available at `http://localhost:8788`. The waitlist form at `/api/waitlist` runs in the Workers runtime exactly as it will in production.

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

Then hard-refresh the site (Ctrl+Shift+R). In DevTools → Network, `/_astro/*.css` should return **200** with `Content-Type: text/css`.

If the deploy command is set to `npx wrangler deploy`, remove it or replace with `npm run deploy` — otherwise static assets in `dist/_astro/` never get uploaded.

## Post-deploy checklist

- [ ] Set Cloudflare Web Analytics token in `src/layouts/BaseLayout.astro` (replace `REPLACE_WITH_CF_ANALYTICS_TOKEN`)
- [ ] Configure Cloudflare rate limiting rule in the Pages dashboard for `/api/waitlist` (recommended: 5 req/min per IP)
- [ ] Verify Turnstile widget appears and blocks submission until solved
- [ ] Test duplicate email → friendly "already on the list" message
- [ ] Attach custom domain `mafely.com` via Cloudflare DNS → Pages custom domain
