# One for All

Frontend-only hub linking to learning websites, grouped by category on one long page. Click a site, get a card with details and a "Visit" link that opens a new tab. Deployed to GitHub Pages at `/one-for-all/`.

## Stack
- Vite + React + TypeScript, React Router (clean URLs), CSS Modules + CSS variables
- Data: one file, `src/data/sites.json` (categories + sites), checked by `validateSiteData`
- Tests: Vitest. Lint: oxlint. Deploy: GitHub Actions to GitHub Pages
- Design: inspired by upstreamworks.com (navy `#002060`, blue `#0777be`, mint `#6cc49a`, Open Sans, 12px radius, soft blue shadows)

## Repo
- Remote: `origin` = github.com/abdulrahman1121/one-for-all. `main` is pushed and has 6 commits.
- Branch: `ci/deploy-pages`. Merge each branch by PR with squash. No `gh` CLI installed.
- Commits need user approval. One-line Conventional Commit subjects, no trailers.

## Current state
- Scaffold, data types, `sites.json` (3 sites, 3 draft categories), validator + loader + tests done; 8 tests pass
- `App.tsx` is an unstyled list grouped by category
- `.github/workflows/deploy.yml` typed by user, matches tested version, passes YAML validator; Pages source set to GitHub Actions. Not yet run on GitHub.

## Next steps
1. Push `ci/deploy-pages`, open PR (expect `build` green, `deploy` skipped), squash merge, confirm live URL
2. `feat/design-system`, then `feat/card-route`
3. `feat/card-route` must add the `404.html` copy of `index.html` (deep links on Pages) and a `basename` of `/one-for-all`

## Decisions log
- 2026-12-16 Vite + React: minimal setup, user sees every piece
- 2026-12-16 React Router, clean URLs, card is a route `/s/:id`: shareable links and Back button; needs `404.html` copy of `index.html` on Pages
- 2026-12-16 CSS Modules + variables: transferable CSS, easy tokens and dark mode later
- 2026-12-16 One JSON file + TypeScript: simple data; TS catches missing fields, validator catches bad values
- 2026-12-16 GitHub Actions deploy: failed build never goes live
- 2026-12-16 Native `<dialog>` for the card: free Esc, focus handling, backdrop
- 2026-12-16 Required fields only: `id`, `name`, `url`, `category`, `shortDescription`
- 2026-12-16 Repo name `one-for-all`, so Vite `base` is `/one-for-all/`
- 2026-12-17 Workflow runs on push to main plus PRs; PRs only check and build, never deploy
- 2026-12-17 Two jobs (`build`, `deploy`): write permissions and the `github-pages` environment only on `deploy`
- 2026-12-17 Actions pinned by major tag (`@v7`, `@v5`): first-party actions, readable
- 2026-12-17 Node version written in the workflow (`24`), not `.nvmrc`
- 2026-12-17 404.html copy deferred to `feat/card-route`: nothing to test until the router exists
- 2026-12-17 Concurrency group per ref; cancel older runs only for PRs, queue main deploys
- 2026-12-17 Skipped `configure-pages`: `base` is already set in `vite.config.ts`

## Progress log
- 2026-12-16 Scaffolded Vite React TS, vitest, data types and JSON
- 2026-12-16 Added `sites.ts` loader, plain list in `App.tsx`, loader test
- 2026-12-16 User typed todos: `validateSiteData.ts` and its tests (matched tested code)
- 2026-12-16 User ran `git branch -M main`, so scaffold landed on `main` without a PR
- 2026-12-17 Started `ci/deploy-pages`; workflow proven in scratch (clean-clone build, YAML validator)
- 2026-12-17 User typed `deploy.yml` (both todos) and switched Pages source to GitHub Actions
