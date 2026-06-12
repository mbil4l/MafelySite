# Changelog

## 2026-06-12 — Initial build

### Added
- `astro.config.mjs` — Astro config with Tailwind v4 Vite plugin, static output, site URL
- `src/styles/global.css` — Tailwind v4 `@theme` with all brand color tokens, Fraunces + Inter fontsource imports, gradient CSS custom properties
- `src/layouts/BaseLayout.astro` — HTML shell with meta tags, OG/Twitter cards, canonical URL, Turnstile script, CF Web Analytics beacon
- `src/pages/index.astro` — Composes all section components
- `src/components/Header.astro` — Sticky header with Mafely wordmark + mint heart SVG, desktop CTA button
- `src/components/Hero.astro` — Plum hero with gradient blobs, tagline chips, H1, subhead, coral CTA
- `src/components/AppPreview.astro` — Dark section with CSS phone mockup, feature bullet list
- `src/components/HowItWorks.astro` — Soft-cream section with 3 feature cards (Discover, Find, Connect)
- `src/components/WaitlistForm.astro` — Plum section with email form island, Turnstile widget, all form states (idle, loading, success, duplicate, error)
- `src/components/Footer.astro` — Minimal footer with wordmark, tagline, copyright
- `functions/api/waitlist.ts` — Cloudflare Pages Function: validates email, verifies Turnstile server-side, inserts to Supabase REST API, handles duplicate 409
- `supabase/migrations/0001_waitlist_signups.sql` — Creates `waitlist_signups` table with RLS enabled (no public policies)
- `public/favicon.svg` — Mint heart SVG favicon
- `wrangler.toml` — Cloudflare Pages config (no secrets, binding names only)
- `.dev.vars.example` — Template for local dev secrets
- `.gitignore` — Updated to cover `.dev.vars` and `.env.*`
- `README.md` — Setup, env vars, local dev, deploy, post-deploy checklist
- `changelog.md` — This file
