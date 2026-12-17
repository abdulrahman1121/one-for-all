# Build log

## Planned
- [ ] Footer
- [ ] Add more sites

## In progress
- `feat/card-route`: router, card dialog, 404 page, link tiles built; Claude took over my 2 todos (workflow line, `closeTarget`)

## Changelog
- 2026-12-17 Card route: tiles open a dialog card at /s/:id, unknown addresses get a 404 page (in progress)
- 2026-12-17 Hero PR merged, live
- 2026-12-17 Hero: Plus Jakarta Sans headings, new words (Claude chose the details, I picked the direction)
- 2026-12-17 Design PR merged, site live
- 2026-12-17 Site icons on tiles (optional `icon` URL, monogram fallback)
- 2026-12-17 Theme toggle, sticky header, hero, category sections, monogram tiles
- 2026-12-17 Contrast helper, safe theme storage, category accent (Claude took over my todos this time), token contrast test
- 2026-12-17 Site is live on GitHub Pages
- 2026-12-17 Added design tokens, self-hosted Open Sans, theme bootstrap
- 2026-12-17 Typed the deploy workflow and switched Pages source
- 2026-12-16 Loader throws on bad data; page lists sites by category
- 2026-12-16 Typed the validator and its 7 tests myself
- 2026-12-16 Scaffolded Vite + React + TS with base path `/one-for-all/`
- 2026-12-16 Added 3 sites: SuperDriver, Game Genie, Vitals

## Decisions and open questions
- Card is a route so links are shareable
- Deploy: PR checks, two jobs, version tags, cancel only PR runs
- Design: static hero, sticky bar, self-hosted font, monogram + favicon, light/dark toggle, accent per category
- Card route: declarative router, nested overlay, go back else home, full 404 page, tile is a Link, simple card, 404.html via workflow step
- Icons: optional URL I set per site, because none of my 3 sites serve /favicon.ico

## Reflections
- TS catches a missing JSON field but not a `javascript:` URL, so I need a validator
- `git branch -M` renames the current branch, so my feature branch became `main`
- The reference's blue is 4.49:1 on its own panel, just under accessibility AA, so I darkened mine
- A PR merged with a merge commit is not a squash, check the button
- Tested favicon paths before building: all 3 returned 404, which would have made the feature useless
- Picking a font is also picking a tone: the friendly words I liked fit a rounded font better than a bold one
- A `<dialog>` closes the same way for Esc, the button and the backdrop, so one `close` event handler covers all three
- Going back is wrong when the card was the first page: I need to know how the visitor arrived
