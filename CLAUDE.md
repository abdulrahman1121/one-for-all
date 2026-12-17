# One for All

Frontend-only hub linking to learning websites, grouped by category on one long page. Click a site, get a card with details and a "Visit" link that opens a new tab. Deployed to GitHub Pages at `/one-for-all/`.

## Stack
- Vite + React + TypeScript, React Router (clean URLs), CSS Modules + CSS variables
- Data: one file, `src/data/sites.json` (categories + sites), checked by `validateSiteData`
- Tests: Vitest. Lint: oxlint. Deploy: GitHub Actions to GitHub Pages
- Design: inspired by upstreamworks.com (navy `#002060`, blue `#0777be`, mint `#6cc49a`, Open Sans, 12px radius, soft blue shadows)

## Repo
- Branch: `chore/scaffold-app` (main has no commits yet). No remote yet, no `gh` CLI installed.
- Commits need user approval. One-line Conventional Commit subjects, no trailers.

## Current state
- Scaffold builds and lints; base path `/one-for-all/` verified in `dist/index.html`
- `types.ts` and `sites.json` (3 sites, 3 draft categories) done
- `validateSiteData.ts` + 7 tests done (typed by user, reviewed, tests/tsc/lint/build pass)
- `src/data/sites.ts` loader validates at import and throws on bad data; `App.tsx` shows an unstyled list grouped by category (checked in browser)

## Next steps
1. Push `main`, open PR for this branch (squash merge)
3. `feat/design-system`, `feat/card-route`, `ci/deploy-pages`

## Decisions log
- 2026-12-16 Vite + React: minimal setup, user sees every piece
- 2026-12-16 React Router, clean URLs, card is a route `/s/:id`: shareable links and Back button; needs `404.html` copy of `index.html` on Pages
- 2026-12-16 CSS Modules + variables: transferable CSS, easy tokens and dark mode later
- 2026-12-16 One JSON file + TypeScript: simple data; TS catches missing fields, validator catches bad values
- 2026-12-16 GitHub Actions deploy: failed build never goes live
- 2026-12-16 Native `<dialog>` for the card: free Esc, focus handling, backdrop
- 2026-12-16 Required fields only: `id`, `name`, `url`, `category`, `shortDescription`
- 2026-12-16 Repo name `one-for-all`, so Vite `base` is `/one-for-all/`

## Progress log
- 2026-12-16 Scaffolded Vite React TS, vitest, data types and JSON
- 2026-12-16 Added `sites.ts` loader, plain list in `App.tsx`, loader test
- 2026-12-16 User typed todos: `validateSiteData.ts` and its tests (matched tested code)
