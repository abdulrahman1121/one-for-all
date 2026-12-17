# Data flow

Status key: `built` exists in code, `planned` does not exist yet.

## 1. System overview

```mermaid
flowchart LR
  JSON["sites.json (built)"] --> VAL["validateSiteData via sites.ts loader (built)"]
  VAL --> APP["React app (built)"]
  GHA["GitHub Actions workflow (built, verified)"] -->|publishes dist| PAGES["GitHub Pages (built, live)"]
  PAGES -->|serves app| BROWSER[Visitor's browser]
  BROWSER --> APP
  APP -->|link opens new tab; icons loaded directly| EXT["External learning sites"]
```

The only data source is `sites.json`, shipped inside the build. There is no server and no database. The app never calls the external sites, it only links to them, so their outages cannot break this app.

## 2. Open a site card (built)

```mermaid
sequenceDiagram
  participant V as Visitor
  participant R as Router
  participant P as Page
  participant D as Card dialog
  V->>P: click a site tile (a router Link)
  P->>R: navigate to /s/vitals
  R->>P: keep long page rendered (Outlet)
  R->>D: mount card for id vitals, showModal()
  V->>D: click Visit
  D-->>V: new tab opens the external site
  V->>D: press Esc, close button or backdrop
  D->>R: dialog "close" event, then closeTarget(location.key)
  R->>P: key is a click inside the app: navigate(-1). Key is "default" (shared link): replace with /
```

The card is a route, so Back closes it and the link can be shared. The page stays rendered underneath so scroll position is kept (checked in browser: 420 before and after). Esc, the close button and a backdrop click all end in the dialog's `close` event, so one function leaves the route. A shared link has no earlier in-app page, so closing replaces the entry with `/` instead of going back out of the site (`closeTarget`, checked with a document marker in browser). Unknown id: full 404 page (section 3b).

## 3. Refresh or shared link on GitHub Pages (built; `404.html` unproven on the live site until after merge)

```mermaid
sequenceDiagram
  participant B as Browser
  participant G as GitHub Pages
  B->>G: GET /one-for-all/s/khan-academy
  G-->>B: no such file, serves 404.html
  Note over B,G: 404.html is a copy of index.html made at build time
  B->>B: React boots, router reads URL, opens card
```

Pages has no file at that path, so the deploy workflow copies `index.html` to `404.html` after the build (one `cp` line in `deploy.yml`, validator ok, proven in a Pages simulator in scratch). Users see the app. The HTTP status is 404, which only matters for search engines. `vite preview` falls back to `index.html` by itself, so it cannot test this.

## 3b. Unknown address (built)

```mermaid
flowchart TD
  URL[URL] --> M{Route match}
  M -->|/| HOME[Page]
  M -->|/s/known-id| CARD[Page + card]
  M -->|/s/unknown-id| NF[404 page, no page behind]
  M -->|anything else| NF
```

`/s/typo` matches the card route, but `HomePage` finds no site for the id and shows the 404 page instead. Tested by rendering each URL in `App.test.tsx`.

## 4. Data model (built)

```mermaid
erDiagram
  CATEGORY ||--o{ SITE : contains
  CATEGORY {
    string id
    string name
    string accent
  }
  SITE {
    string id
    string name
    string url
    string category
    string shortDescription
    string icon "optional"
  }
```

`SITE.category` holds a `CATEGORY.id`. `CATEGORY.accent` names a CSS color variable (`blue`, `mint` or `spark`). TypeScript checks the fields exist, `validateSiteData` (built) checks the values.

## 5. Failure paths

| What fails | What happens | Status |
|---|---|---|
| Bad data in `sites.json` | Validator lists every problem; loader throws at import and tests fail (built); CI blocking deploy is planned | built (validator, loader, tests), planned (CI) |
| `javascript:` or invalid URL | Validator rejects it before the loader exports data, so no bad `href` is rendered | built |
| Unknown `/s/:id` or any other unknown path | Full 404 page with a link home (tests + browser) | built |
| Test, lint or build fails in CI | Run stops, `deploy` never starts, old site stays live | built, verified |
| Pages source not set to GitHub Actions | `deploy` job errors, nothing published (source is now set) | built, verified |
| Refresh on a deep link | 404.html fallback boots the app | built; scratch-proven, live proof after merge |
| Card opened by a shared link, then closed | Replaces the entry with `/`; never `navigate(-1)` out of the site | built |
| Esc, close button, backdrop, Back button | All close the card; body scroll lock is released (browser-tested) | built |
| Wrong base path | Blank page (assets 404); checked in `dist/index.html` | built |
| Accent name not in the allowed list | Validator error, tests fail | built |
| A design color drops below AA contrast | `tokens.test.ts` fails the build | built |
| Category with no sites | Empty state message | planned |
| localStorage blocked | Theme falls back to the system setting; toggle still works for the visit (tested in browser) | built |
| Open Sans or Plus Jakarta Sans fails to load | Next font in the stack is used (Open Sans, then system), text stays visible (`font-display: swap`) | built |
| Icon missing, blocked or site down | `onError` drops the image, tile keeps its monogram (tested in browser) | built |
| Bad `icon` value (`javascript:`, `data:`, not a URL) | Validator error, tests fail | built |
| External site is down | Only that tab fails, this app is unaffected | built |

## 6. Deploy pipeline (built, verified live)

```mermaid
sequenceDiagram
  participant Dev as Developer
  participant GH as GitHub
  participant B as build job
  participant D as deploy job
  participant P as GitHub Pages
  Dev->>GH: open PR
  GH->>B: lint, test, build, upload artifact
  B-->>GH: pass or fail shown on the PR
  Dev->>GH: squash merge to main
  GH->>B: same steps again
  B->>D: artifact of dist/ (only if all steps passed)
  D->>P: publish artifact
  P-->>Dev: live at abdulrahman1121.github.io/one-for-all
```

The `build` job runs with read-only access on PRs and on main. Only the `deploy` job has `pages: write` and `id-token: write`, and it runs only for a push to `main` after `build` passes. A failed step stops the run, so the previous version stays live. Newer PR runs cancel older ones; main deploys queue.

## 7. Theme (built)

```mermaid
flowchart TD
  LOAD[Page starts loading] --> BOOT["Inline script in index.html (built)"]
  BOOT -->|reads| LS[("localStorage 'theme'")]
  BOOT -->|if empty or blocked| SYS["System setting (prefers-color-scheme)"]
  BOOT -->|sets| ATTR["html data-theme (built)"]
  ATTR --> CSS["tokens.css picks light or dark values (built)"]
  TOGGLE["Toggle button + useTheme (built)"] -->|flips| ATTR
  TOGGLE -->|saves, ignores errors| LS
```

The inline script runs before the first paint, so dark-mode visitors never see a white flash. It repeats the rule the React code will use (saved choice first, then the system setting); the React side is `src/theme` (`themeStorage.ts` unit tested, `useTheme.ts` wraps it). If storage is blocked, the visit still works, the choice just is not remembered.

## 8. Page structure (built)

```mermaid
flowchart TD
  DATA["siteData (sites.ts, validated)"] --> HOME[HomePage]
  THEME["useTheme"] --> APP[App routes]
  APP --> HOME
  HOME --> OUTLET["Outlet: SiteCardRoute, SiteCard dialog"]
  HOME --> HEADER["Header: category links + ThemeToggle"]
  HOME --> HERO[Hero]
  HOME --> SECTION["CategorySection per category"]
  SECTION -->|sets --section-accent from category.accent| TILE["SiteTile (Link): monogram, name, description"]
```

All page data flows one way, from the validated `siteData` down into components. Nothing is fetched at runtime. Tiles are router links to `/s/:id`. Each tile may load the site's own icon directly from that site (built); see the failure table.
