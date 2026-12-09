# Zerovant Labs Corporate Site

Corporate web application for **Zerovant Labs** ("Building secure protocols and privacy-preserving credit infrastructure."). Built with Next.js 15 App Router, TypeScript strict mode, Tailwind CSS v4, Motion for React, and MDX.

## Quickstart (Local Development & Preview)

Requirements: Node.js 22+ and npm.

```powershell
npm install
npm run typecheck
npm run lint
npm run test
npm run build
npm run start
```

Open `http://localhost:3000` (or `npx next start -p 3005` to bind port 3005).

## Environment Configuration

Copy `.env.example` to `.env.local` if you want to override defaults:

- `NEXT_PUBLIC_SITE_URL`: Intended canonical URL (`https://zerovantlabs.tech` in production; defaults to `http://localhost:3000` locally).
- `GITHUB_TOKEN`: Optional server-side token used only by `/open-source` (`lib/github/org.ts`) to raise public GitHub REST rate limits during 1-hour ISR revalidation. Never prefix with `NEXT_PUBLIC_`.

## Architecture & Docs

- `docs/design-system.md` - Light-first neutral/violet token definitions and typography rules
- `docs/animation-map.md` - Motion architecture covering Forge entrance splash, RollingLine, AuroraBackground, ContourField, top dropdown multi-level menu, enlarged ChangelogTimeline, and deterministic Meteors
- `docs/assets.md` - Provenance ledger for official brand and project assets under `public/brand/` and `public/projects/`

## Deploying to `zerovantlabs.tech`

1. Point DNS for `zerovantlabs.tech` and `www.zerovantlabs.tech` to your hosting provider (for Vercel: `A` record `76.76.21.21` or provider-assigned `CNAME`).
2. Set `NEXT_PUBLIC_SITE_URL=https://zerovantlabs.tech` in production environment variables.
3. Optionally configure a read-only public-scope `GITHUB_TOKEN` on the server so `/open-source` stays synced hourly without rate-limit fallback.
4. Build and deploy with `npm run build && npm run start` or connect the repository directly to Vercel.
5. Verify `/sitemap.xml`, `/robots.txt`, `/company`, `/build/zekcap`, `/build/tokenscope`, and Light/Dark theme persistence over HTTPS after DNS propagation.
