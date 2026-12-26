# Changelog

## 2026-12-26 — Next.js and a full redesign

### Changed
- Astro replaced by Next.js 16 (static export to `dist/`). Cloudflare Pages settings, `functions/` and the database are unchanged
- New page built around screenshots of the real app: hero with the waitlist form, how it works, hobby type, safety rules, questions
- `src/components/WaitlistForm.tsx` — one Turnstile token per submit; says when a signup failed or the address is already on the list
- `src/screens/people.webp` — retaken from the top of Nearby, with the map (hand-drawn) and the people below it
- Colours and typefaces now match the app, except gold, which is `#e6be8a` on the site and `#ffc30b` in the app; logo and icons traced from `MafelyLogo.jpg`

### Added
- `src/app/{privacy,terms,guidelines}/page.tsx`, `src/components/LegalPage.tsx` — Privacy Policy, Terms of Service and Community Guidelines for the site and the app, written from the app's code. `/privacy#delete` and `/guidelines#child-safety` are the pages Google Play asks for
- `src/app/page.tsx` — table comparing Mafely with group event sites and weekly dinners with strangers, without naming anyone
- `src/components/Headline.tsx` — six headlines at the top of the home page, starting on a random one each visit and changing every 5 seconds with a fade. It has a pause button and stays still for people who turned off motion
- `functions/api/waitlist.ts`, `supabase/headline-report.sql` — each sign-up saves the first headline seen; the report counts sign-ups, app accounts and people who joined an event per headline
- `src/components/Categories.tsx` — the app's hobby categories as chips you can tap, next to the app's hobby picker, after the hobby type section
- `src/components/Glance.tsx` — eight more app screens at a glance: setup, hobby card, friend code, map, pokes, contact card, badges, first four weeks
- `src/app/opengraph-image.png` — the old site linked to a share image that did not exist

### Removed
- Unsupported claims: "2,400+ people", "60+ communities", "12 cities", "Ads. Ever.", sample profiles shown as real people
- `astro`, `motion`, `cobe`, `clsx`, `tailwind-merge`; the analytics tag that only held a placeholder token

## 2026-07-20 — Cloudflare Pages CSS/deploy fix

### Changed
- `src/styles/global.css` — added Tailwind v4 `@source` glob so utility classes are generated reliably in CI/Linux builds
- `wrangler.toml` — documented Pages-only deploy settings (`pages_build_output_dir`; do not use `wrangler deploy`)
- `package.json` — added `deploy` and `pages:dev` scripts using `wrangler pages deploy` / `wrangler pages dev`
- `README.md` — Cloudflare build settings table + CSS troubleshooting (empty deploy command, Node 22, `dist` output)
- `.node-version` — pin Node 22 for Cloudflare Pages builds

### Fixed
- `src/layouts/BaseLayout.astro` — removed TypeScript generic from inline reveal script

## 2026-06-30 — Interactive React islands (Motion + cobe)

### Added
- React support in Astro: `@astrojs/react` integration in `astro.config.mjs`; `react`, `react-dom`, `motion`, `clsx`, `tailwind-merge`, `cobe` deps
- shadcn-style structure: `@/*` path alias + JSX config in `tsconfig.json`, `src/lib/utils.ts` (`cn` helper). In Astro, `/components/ui` lives at `src/components/ui` (the `@/*` alias maps to `src/*`)
- `src/components/ui/text-roll.tsx` — per-letter hover "roll" (Motion). Recolored default to `soft-cream`; callers override with palette accents
- `src/components/ui/cobe-globe-pulse.tsx` — draggable WebGL globe. Recolored to Mafely (plum landmasses, mint markers/arcs, dark-brown marker ring); markers = launch cities
- `src/components/ui/manifesto-words.tsx` — React island pairing TextRoll (hover) with a Motion `whileInView` staggered entrance; respects reduced-motion
- `src/components/Manifesto.astro` — "More than an app" section mounting the words island (`client:visible`) on plum
- `src/components/GlobeSection.astro` — "From your street to the whole world" section mounting `GlobePulse` (`client:visible`) with 10 Mafely city markers + city chips + CTA

### Changed
- `src/pages/index.astro` — Order now: Hero → Interests → Manifesto → AppPreview → HowItWorks → Community → GlobeSection → Waitlist
- Both islands are code-split and hydrate only when scrolled into view (`client:visible`), keeping initial JS at zero for the static shell

## 2026-06-30 — Landing page redesign

### Added
- `src/components/Interests.astro` — Two-row auto-scrolling marquee of interest/topic pills (palette-colored, edge-faded, pauses on hover, wraps statically under reduced-motion)
- `src/components/Community.astro` — "Real people nearby" section: 6 illustrative profile cards (avatar, role, distance, interest chips) + a 4-up stats band
- Motion system in `src/styles/global.css` — scroll-reveal (`.reveal` + stagger `.reveal-d1..4`), `marquee`/`marquee-track`, and `float-soft` utilities; all decorative motion gated behind `prefers-reduced-motion`
- IntersectionObserver scroll-reveal script + `<noscript>` fallback in `src/layouts/BaseLayout.astro`

### Changed
- `src/components/Hero.astro` — Live "Early access is opening" badge, dual CTA (primary + "See how it works"), avatar-cluster social proof ("2,400+ people…"), floating gradient blobs, staggered entrance
- `src/components/Header.astro` — Transparent → blurred/translucent backdrop on scroll; CTA now visible on mobile; logo hover
- `src/components/HowItWorks.astro` — `#how` anchor, per-step accent theming, gradient connector line, icon tiles, hover lift, reveal
- `src/components/AppPreview.astro` — Section moved to cocoa for tonal rhythm, gentle float + reveal on phone/copy
- `src/components/WaitlistForm.astro` — Reveal on intro copy (form/Turnstile logic unchanged)
- `src/components/Footer.astro` — Quick links (How it works, Early access, Contact)
- `src/pages/index.astro` — New section order: Hero → Interests → AppPreview → HowItWorks → Community → Waitlist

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
