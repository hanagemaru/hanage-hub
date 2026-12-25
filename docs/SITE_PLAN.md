# hanage.app site plan

## Role of this repository

`hanage-hub` is the catalog and introduction site for games and small web apps made by hanagemaru. Each product remains in its own repository and is deployed independently, but new play URLs are published under `https://hanage.app/` on a product-specific path. Each path can be routed to its own Cloudflare Worker; the application code does not need to be bundled into the hub repository.

## Published products

| Product | Repository | Status |
| --- | --- | --- |
| Multicolor Sweeper | `hanagemaru/multicolor-sweeper` | 公開中 |
| Putt | `hanagemaru/putt` | 公開中 |
| 競走馬血統ならべ | `hanagemaru/-family-tree-game` | 公開中 |
| Thoroughbred Pedigree Puzzle | `hanagemaru/-family-tree-game` (`release/international-pedigree`) | 英語版ベータ |

Gradient Sweeper is **not** published on this hub. Its pages and links were removed on 2026-09-04.

## URL structure

| Purpose | URL |
| --- | --- |
| Hub site | `https://hanage.app/` |
| Games index | `https://hanage.app/games/` |
| Multicolor Sweeper introduction | `https://hanage.app/games/multicolor-sweeper/` |
| Multicolor Sweeper legacy game (still playable) | `https://mcsweeper.hanage.app/` |
| Multicolor Sweeper game (**published**) | `https://hanage.app/games/multicolor-sweeper/play/` |
| Putt introduction | `https://hanage.app/games/putt/` |
| Putt game (**published**) | `https://hanage.app/games/putt/play/` |
| Putt legacy game (still playable) | `https://putt.hanage.app/` |
| 競走馬血統ならべ introduction | `https://hanage.app/games/horse-pedigree/` |
| 競走馬血統ならべ game (**published**) | `https://hanage.app/games/horse-pedigree/play/` |
| Thoroughbred Pedigree Puzzle introduction | `https://hanage.app/games/horse-pedigree-international/` |
| Thoroughbred Pedigree Puzzle play | `https://hanage.app/games/horse-pedigree-international/play/` |

The catalog's play URLs live in `src/lib/site.ts` (`GAME_URLS`) and are guarded by per-game release flags. Do not switch a flag or add a play URL to the sitemap until its production route is verified. The root domain is the canonical origin for new app paths; www app paths must redirect to the root to avoid duplicate localStorage identities.

### Languages

Japanese pages keep the paths above with no prefix. English pages sit under `/en/`
(`https://hanage.app/en/games/putt/`, and so on). The asymmetry is deliberate: the
Japanese URLs were published first, and moving them to `/ja/` would throw away the
links and search results they already have.

`src/lib/i18n.ts` owns the mapping. Do not build a localized path anywhere else.

Each language has its own root layout (`src/app/(ja)/layout.tsx` and
`src/app/(en)/layout.tsx`) so that `<html lang>` is correct per language. Route
groups do not appear in the URL, which is what keeps the Japanese paths unchanged.
Switching language is a full page load, because it crosses root layouts.

Page files under `src/app` hold only metadata and a locale; the markup lives in
`src/components/pages/`, shared by both languages. All wording lives in
`src/lib/content/ja.ts` and `src/lib/content/en.ts`, which must both satisfy the
`Content` type — so a new page, game, or update entry does not build until it has
text in both languages.

**Current policy (2026-11-14):** New products should normally ship at `hanage.app/games/<slug>/play/` (or a similar `hanage.app` path for non-game apps), not at a dedicated product subdomain. Introduction/help pages stay on `hanage.app`; app play links open in a separate tab. Existing subdomains remain available without forced redirects. For Putt and Multicolor Sweeper, old and new URLs share each game's production ranking D1 while browser-local IDs and personal bests remain origin-specific; no manual transfer feature is provided. This URL structure was adopted for AdSense content-value remediation, but does not guarantee approval. See [the parallel URL plan](GAME_URL_AND_PLAYER_MIGRATION_2026-11-14.md) and [current status](PROJECT_STATUS.md).

## Design direction

- The games index uses a compact tile grid: two columns on mobile and four columns on larger screens.
- Only released or genuinely in-development products are shown; the grid is not padded with placeholder tiles.
- Each product has an introduction page before opening the independently deployed app, generally in a separate browser tab at a same-domain play path.
- The first release prioritizes fast loading, touch targets, readable Japanese text, and a simple storefront-like browse experience.
- Corners are square. Tiles, cards, buttons, badges, and tags carry no border radius. This keeps the hub away from a generic phone-OS look and matches the pixel artwork, whose square edges the old 18px radius was clipping.
- Depth comes from lines, never from shadows or blur — there is no `--shadow` and no `--radius`; do not reintroduce either. Line weight carries meaning, so keep the three tiers apart:
  - `--frame` (3px ink) marks the work itself: the game artwork on tiles and detail pages, and nothing else. Spending it elsewhere is what made an earlier build read as all frame and no content.
  - `--rule` (1px, muted) marks a container that merely holds text: cards, the updates row, the screenshot strip, the footer edge.
  - Controls get no border at all. Pressable things are shown with colour: the primary button is a solid blue block, the secondary button a blue tint (never white — it disappears against the white cards), and the language switch a light block on the dark header bar. A white or transparent control with only a border reads as a label, not a button.
- Tags and the update kind are labels, not controls, so they stay neutral grey. Giving them a colour or a heavy border makes them look pressable.
- The tile badge marks an exception only. Anything published carries no badge — a badge on every tile states nothing. `GameText.status` is `string | null` and both languages must write `null` explicitly, so a game cannot be marked in one language and not the other. Keep the badge yellow: darker fills are unreadable over the dark Sweeper artwork.
- The header is a solid ink bar with a light wordmark. The footer is separated by `--rule`, like any other container.
- The site is set in M PLUS 1p at weights 400, 700 and 900 — those three only, so `font-weight` values in between do not silently round to a face that is not shipped. Its squared-off letterforms share a skeleton with the pixel artwork. Japanese and English pages use the same family, so switching language does not change the site's voice.
- Fonts are self-hosted as subsets under `public/fonts/`, never loaded from Google Fonts: no third-party request, and nothing to disclose in the privacy notice. See README.md for how to rebuild the subsets after adding text.

## Deployment

The hub deploys from `main` to Cloudflare Workers Static Assets. The Next.js static export is served from `out/`.

- Primary URL: `https://hanage.app/`
- Alias: `https://www.hanage.app/`
- Worker URL: `https://hanage-hub.jibunnha.workers.dev/`
- Multicolor Sweeper is live at `hanage.app/games/multicolor-sweeper/play/` via its independent `sweeper-hub` Worker and at `mcsweeper.hanage.app/`. Both share the game's production ranking D1.
- 競走馬血統ならべ is live at `hanage.app/games/horse-pedigree/play/` via its independent `horse-pedigree-hub` Worker and its own ranking D1. See [current status](PROJECT_STATUS.md).
- Putt is live at `hanage.app/games/putt/play/` via its independent `putt-hub` Worker, and at the existing `putt.hanage.app/` Worker. Both read the same production `putt-ranking` D1. GitHub Pages is only a legacy fallback.
- The former Netlify project is kept only as a temporary rollback target; its custom domains are detached.

## Advertising and privacy

The shared implementation policy is [`docs/ADVERTISING_POLICY.md`](./ADVERTISING_POLICY.md). It is the source of truth for rules shared by the hub and all first-party games. Each game specification keeps only its game-specific display timing and transitions.

- Planned providers: Google AdSense and H5 Games Ads.
- No game advertising is running. Cloudflare Web Analytics and limited first-party gameplay measurement are used; see the latest project and game status records for the exact rollout.
- The public privacy notice is maintained at `https://hanage.app/privacy/`; each game must provide a visible link to it before advertising is enabled.
- AdSense approval, required consent management, `ads.txt`, privacy disclosure, and real-device QA are release gates for advertising.
