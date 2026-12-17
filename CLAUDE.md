# One for All

Frontend-only hub linking to learning websites, grouped by category on one long page. Click a site, get a card with details and a "Visit" link that opens a new tab. Deployed to GitHub Pages at `/one-for-all/`.

## Stack
- Vite + React + TypeScript, React Router (clean URLs), CSS Modules + CSS variables
- Data: one file, `src/data/sites.json` (categories + sites), checked by `validateSiteData`
- Tests: Vitest. Lint: oxlint. Deploy: GitHub Actions to GitHub Pages
- Design: inspired by upstreamworks.com (navy, blue, mint, Open Sans, 12px radius, soft blue shadows). Tokens in `src/styles/tokens.css`, light + dark themes, accents `blue`/`mint`/`spark`

## Repo
- Remote: `origin` = github.com/abdulrahman1121/one-for-all. Site is live at abdulrahman1121.github.io/one-for-all (deployed by Actions).
- Branch: `docs/card-route-live`. Merge each branch by PR with **Squash and merge** (PRs #1 to #4 were all merged with a plain merge commit). No `gh` CLI installed.
- Commits need user approval. One-line Conventional Commit subjects, no trailers.

## Current state
- Scaffold, data types, `sites.json` (3 sites, 3 draft categories), validator + loader + tests done; 8 tests pass
- Deploy works: PR run and main run both green, live site verified (same bundle hash as local build)
- `App.tsx` is still an unstyled list grouped by category
- On `feat/design-system`: `tokens.css`, `global.css`, self-hosted Open Sans (latin 400/600), inline theme bootstrap in `index.html` (tested), `<noscript>` message
- `src/theme/contrast.ts` (WCAG ratio) and `src/theme/themeStorage.ts` (safe localStorage) with tests; `Category.accent` added to types, validator, `sites.json`
- `src/styles/tokens.test.ts` fails the build if any token pair drops below AA (4.5:1, or 3:1 for the large hero highlight). 61 tests pass.
- UI built: `useTheme` + `ThemeToggle`, sticky `Header` (category links scroll sideways on mobile), static-gradient `Hero`, `CategorySection` (accent bar, empty state), `SiteTile` (monogram, plus the site's own icon next to the name when `icon` is set and loads), skip link. Checked in browser: both themes, 375px width, toggle saves, blocked storage does not crash, anchor jumps clear the header. 73 tests pass.
- `Site.icon` optional http(s) URL, hotlinked from the site (`referrerPolicy=no-referrer`, hidden on load error), validated. 75 tests pass.
- Hero typography (branch `feat/hero-typography`): Plus Jakarta Sans 800 hero headline, 700 for all headings/brand/button, Open Sans for body; hero copy "Welcome / Pick a place. Start learning. / Friendly, hand-picked sites for math, reading, driving and science. / Let's go". Verified in browser (dark, light, 375px). Fonts are same-origin.
- Card route (branch `feat/card-route`): React Router declarative, `HomePage` + `<Outlet/>` + `SiteCardRoute`/`SiteCard` (native `<dialog>`), `NotFound` (unknown path or id), tiles are `Link`s, `basename` from `BASE_URL`. Browser-tested (click, Esc, backdrop, Back, shared link, 404, mobile, StrictMode). 87 tests pass in scratch.
- `closeTarget.ts` + test and the `cp dist/index.html dist/404.html` workflow step added by Claude (user asked to take over both todos); 87 tests pass, tsc, lint, build clean, workflow validator ok. `404.html` verified live after PR #4 (deep link, refresh, close, unknown id).
- Not yet built: footer

## Next steps
1. Merge this docs branch (Squash and merge)
2. Later: footer, more sites, home layout redesign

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
- 2026-12-17 Design: static navy gradient hero, slim sticky header with category links, self-hosted Open Sans (no third party)
- 2026-12-17 Tiles: monogram plus favicon; favicon hidden if it fails (user dropped screenshots: they go stale)
- 2026-12-17 Light/dark with a two-state toggle, saved in localStorage, defaults to system; inline script prevents a white flash
- 2026-12-17 Category accent is a token name in `sites.json` (`"accent": "blue"`), validated against `ACCENTS`
- 2026-12-17 Category names kept as drafted; hero text written by Claude, user may edit
- 2026-12-17 Light blue accent darkened to `#0571b8`: reference `#0777be` is 4.49:1 on the panel, just under AA
- 2026-12-17 Favicons: optional `icon` URL in `sites.json`, loaded from the site, monogram stays if missing. The 3 sites return 404 for `/favicon.ico`, so the icon URL is set by hand.
- 2026-12-17 Hero: user chose direction B (bold geometric sans) and, when asked for details, said "you choose" and to take over the todo. Claude chose: words from the C draft, Plus Jakarta Sans for headings everywhere (800 hero, 700 elsewhere), Open Sans body, button radius unchanged (8px).
- 2026-12-17 Card route: declarative router, nested overlay, close goes back if opened in-app else replaces with `/`, full 404 page, tile is a router Link, card shows name + description + Visit button only, `404.html` made by a workflow step (user chose; npm script and Vite plugin were the others)

## Progress log
- 2026-12-16 Scaffolded Vite React TS, vitest, data types and JSON
- 2026-12-16 Added `sites.ts` loader, plain list in `App.tsx`, loader test
- 2026-12-16 User typed todos: `validateSiteData.ts` and its tests (matched tested code)
- 2026-12-16 User ran `git branch -M main`, so scaffold landed on `main` without a PR
- 2026-12-17 Started `ci/deploy-pages`; workflow proven in scratch (clean-clone build, YAML validator)
- 2026-12-17 User typed `deploy.yml` (both todos) and switched Pages source to GitHub Actions
- 2026-12-17 PR #1 merged, site live; started `feat/design-system`: tokens, font, theme bootstrap built; 3 todos proven in scratch
- 2026-12-17 User asked Claude to take over the 3 todos (contrast, themeStorage, accent); applied tested versions, 22 tests passed. Added token contrast test (Vitest blanks `.css` imports, so it reads the file with `fs`).
- 2026-12-17 Built monogram helper, theme toggle, header, hero, sections, tiles; verified in browser (desktop, mobile, light, dark)
- 2026-12-17 Added optional `icon` (types, validator + tests, JSON, tile); verified in browser incl. a deliberately broken icon
- 2026-12-17 PR #2 merged; started `feat/hero-typography`: Plus Jakarta Sans self-hosted, headings and hero restyled, hero copy changed; 75 tests pass
- 2026-12-17 Started `feat/card-route`: router, card, 404 page, link tiles built and tested in a scratch copy; user then asked Claude to take over both todos; applied tested versions, all checks pass
- 2026-12-17 PR #4 merged, deploy green; live checks passed: /s/vitals opens card (also after refresh), close stays on site, /s/typo shows 404 page
