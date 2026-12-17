# Build log

## Planned
- [ ] Design tokens and hero
- [ ] Category sections and site tiles
- [ ] Card as a route with native dialog
- [ ] 404.html trick for refresh and shared links
- [ ] GitHub Actions deploy to Pages
- [ ] Add more sites

## In progress
- `chore/scaffold-app`: ready for PR

## Changelog
- 2026-12-16 Loader throws on bad data; page lists sites by category
- 2026-12-16 Typed the validator and its 7 tests myself
- 2026-12-16 Scaffolded Vite + React + TS with base path `/one-for-all/`
- 2026-12-16 Added 3 sites: SuperDriver, Game Genie, Vitals

## Decisions and open questions
- Card is a route so links are shareable
- Open: final category names (drafts so far)

## Reflections
- TS catches a missing JSON field but not a `javascript:` URL, so I need a validator
