<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Hanage Hub project instructions

## Purpose

Hanage Hub is the public catalog and same-domain entry point for independently developed games and web apps. The visual direction is a mobile-first, tile-based catalog inspired by the pre-renewal Nintendo store. Keep the presentation playful, simple, and easy to scan.

## Technical baseline

- Next.js 16 App Router, React 19, and TypeScript.
- Static export is enabled in `next.config.ts`.
- Cloudflare Workers (Static Assets) is the live production host. It is configured in `wrangler.jsonc` and deployed by `.github/workflows/deploy.yml` when the repository variable `CLOUDFLARE_DEPLOY` is `true`.
- Netlify is retained temporarily for rollback and Deploy Previews; its custom-domain DNS records have been removed.
- `main` is the production branch.
- Primary production URL: https://hanage.app/
- Additional production URL: https://www.hanage.app/
- Worker URL: https://hanage-hub.jibunnha.workers.dev/

Do not add server-only Next.js features unless the hosting/export strategy is intentionally changed.

## Working rules

1. Read `docs/AI_HANDOFF.md`, `README.md`, `docs/PROJECT_STATUS.md`, and the relevant part of `docs/SITE_PLAN.md` before making structural changes.
2. Preserve the tile-based catalog direction and verify mobile layouts first.
3. Keep each game/app in its own source repository and deployable Worker, but publish new app play URLs under `https://hanage.app/` (normally `/games/<slug>/play/`). The catalog links to these same-domain URLs, opening games in a separate tab. Keep existing legacy subdomains running during parallel publication; do not redirect or merge player identities automatically. The rollout plan and live availability are recorded in `docs/SITE_PLAN.md` and `docs/PROJECT_STATUS.md`.
4. Do not commit credentials, analytics secrets, advertising IDs, or Netlify tokens.
5. Do not change production domains, hosting settings, or monetization behavior without explicit user approval.
6. Keep documentation updated when deployment, URL structure, major design decisions, or the current development status changes.

## Writing and copy

For changes to user-facing text, follow [`docs/WRITING_STYLE.md`](./docs/WRITING_STYLE.md). Keep game behavior and factual claims accurate, and update Japanese and English copy together.

## Required checks

Before proposing a merge, run:

```bash
npm run lint
npm run build
```

For visual changes, also check the home page and affected routes at mobile and desktop widths.
