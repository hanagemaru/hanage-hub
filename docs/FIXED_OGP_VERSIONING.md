# Fixed OGP versioning (2026-12-25)

## Contract
- Applies to the fixed, 1200 × 630 PNGs on the three game landing pages (JA/EN) and the three independent game play pages, including the existing Putt/Sweeper legacy builds. Dynamic per-result share endpoints are deliberately excluded.
- The game/landing page URLs and canonical links do not change. The source PNG path remains stable. At build time, the first 16 hex characters of SHA-256 of its exact bytes are used as `?v=<hash>` for both `og:image` and `twitter:image`. Same bytes = same URL, changed bytes = changed URL. No date/version counter or manual metadata edits.
- Keeping the PNG path stable means older query-version URLs remain reachable after an update (they may serve the current image after a cache miss). Preserve the already published dated horse OGP path too. Query strings are a cache key, not a guarantee that external platforms refresh a cached page or its old card.
- Each independently deployed repository owns its own fixed OGP image. Introduction images in this repo intentionally remain independent (initially mirror the game images). If the design should match in both locations, update both source PNGs and deploy the affected repos. No build-time calls to another live site, no cross-repo version dependencies.
- `scripts/ogp-version.mjs` is the identical dependency-free helper (v1) in the hub and all three game repos. It validates PNG header/dimensions, computes the content hash, and verifies emitted metadata. Vite gets the hash before its build/PWA precache generation; Next gets it before static export. No source files generated in a build.
- Do not manually rename the PNG or modify the metadata when its image changes. Replace the source and run the ordinary build. Do not change dynamic result share URLs, rankings, stored game data, or hosting routes.

## Source paths
| Page | Repository | File |
| --- | --- | --- |
| Landing pages | hanage-hub | public/ogp/{horse-pedigree,putt,multicolor-sweeper}.png |
| Horse play | -family-tree-game | ogp.png |
| Putt play | putt | public/ogp.png |
| Sweeper play | multicolor-sweeper | public/ogp.png |

## Verification
Run the normal build and its existing CI. Build fails if a configured image is not a 1200x630 PNG, metadata is absent, or OG/Twitter URLs disagree. Verify deployed HTML plus the actual public image response (hash must equal v). X may still cache the *page* or the old draft; verify in X separately, don't rotate game URLs in response.
