# Architecture changes

- 2026-12-17 Card route and `404.html` step verified live (deep link, refresh, close, unknown id)
- 2026-12-17 Card route built: React Router (declarative), nested `/s/:id` overlay, native dialog, 404 page, tiles are links; `404.html` workflow step added
- 2026-12-17 Added self-hosted Plus Jakarta Sans (700, 800) for headings; still no third-party font requests
- 2026-12-17 Added optional `Site.icon`; the browser now requests each listed site's icon directly (no referrer)
- 2026-12-17 Page UI built (header, hero, sections, tiles, theme toggle); added page structure diagram
- 2026-12-17 Added `Category.accent` to the data model; token contrast checked in tests
- 2026-12-17 Added theme flow (inline bootstrap built, toggle planned); deploy pipeline verified live
- 2026-12-17 Added `.github/workflows/deploy.yml`: PR checks, two jobs, deploy only from main (not yet run on GitHub)
- 2026-12-16 `sites.ts` loader now runs the validator at import; app renders list from it
- 2026-12-16 Built `validateSiteData` plus tests
- 2026-12-16 Created docs. Static frontend, data in one JSON file, card as a route (see CLAUDE.md decisions log)
