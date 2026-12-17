# Data flow

Status key: `built` exists in code, `planned` does not exist yet.

## 1. System overview

```mermaid
flowchart LR
  JSON["sites.json (built)"] --> VAL["validateSiteData (built, not yet called by the app)"]
  VAL --> APP["React app (scaffold built, UI planned)"]
  GHA["GitHub Actions build (planned)"] -->|publishes dist| PAGES["GitHub Pages (planned)"]
  PAGES -->|serves app| BROWSER[Visitor's browser]
  BROWSER --> APP
  APP -->|link opens new tab| EXT["External learning sites"]
```

The only data source is `sites.json`, shipped inside the build. There is no server and no database. The app never calls the external sites, it only links to them, so their outages cannot break this app.

## 2. Open a site card (planned)

```mermaid
sequenceDiagram
  participant V as Visitor
  participant R as Router
  participant P as Page
  participant D as Card dialog
  V->>P: click a site tile
  P->>R: navigate to /s/khan-academy
  R->>P: keep long page rendered
  R->>D: open card for id khan-academy
  V->>D: click Visit
  D-->>V: new tab opens the external site
  V->>D: press Esc or close
  D->>R: navigate back to /
```

The card is a route, so Back closes it and the link can be shared. The page stays rendered underneath so scroll position is kept. Unknown id: page shows the list and a "site not found" message.

## 3. Refresh or shared link on GitHub Pages (planned)

```mermaid
sequenceDiagram
  participant B as Browser
  participant G as GitHub Pages
  B->>G: GET /one-for-all/s/khan-academy
  G-->>B: no such file, serves 404.html
  Note over B,G: 404.html is a copy of index.html made at build time
  B->>B: React boots, router reads URL, opens card
```

Pages has no file at that path, so the build copies `index.html` to `404.html`. Users see the app. The HTTP status is 404, which only matters for search engines.

## 4. Data model (built: types only)

```mermaid
erDiagram
  CATEGORY ||--o{ SITE : contains
  CATEGORY {
    string id
    string name
  }
  SITE {
    string id
    string name
    string url
    string category
    string shortDescription
  }
```

`SITE.category` holds a `CATEGORY.id`. TypeScript checks the fields exist, `validateSiteData` (built) checks the values.

## 5. Failure paths

| What fails | What happens | Status |
|---|---|---|
| Bad data in `sites.json` | Validator lists every problem and a test fails (built); loader throwing and CI blocking deploy are planned | built (tests), planned (loader, CI) |
| `javascript:` or invalid URL | Validator rejects it (tested); the app must call it before rendering `href` | built (validator), planned (loader) |
| Unknown `/s/:id` | List shows, "site not found" message | planned |
| Refresh on a deep link | 404.html fallback boots the app | planned |
| Wrong base path | Blank page (assets 404); checked in `dist/index.html` | built |
| Category with no sites | Empty state message | planned |
| External site is down | Only that tab fails, this app is unaffected | built |
