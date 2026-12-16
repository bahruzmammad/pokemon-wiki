# Pokémon Wiki · Pokédex

A flat, ArchWiki-inspired Pokédex and technical wiki built with **React 19**, **Vite 8**, **Axios**, **styled-components 6** and plain JavaScript (`.js` / `.jsx`, no TypeScript).

Browse the National Pokédex, open any species for base stats, abilities, moves and species metadata, and read the built-in documentation — in a light ArchWiki-style scheme, a dark neutral scheme, or a **system** mode that follows the operating system live. The entire interface is flat: solid fills, 1px borders and **zero gradients**.

## Screenshots

| Home — light | Home — dark |
| --- | --- |
| ![Home page in light mode](docs/screenshots/home-light.png) | ![Home page in dark mode](docs/screenshots/home-dark.png) |

| Detail — light | Detail — dark |
| --- | --- |
| ![Bulbasaur detail page in light mode](docs/screenshots/detail-light.png) | ![Bulbasaur detail page in dark mode](docs/screenshots/detail-dark.png) |

| Wiki — light | Wiki — dark |
| --- | --- |
| ![Wiki documentation page in light mode](docs/screenshots/wiki-light.png) | ![Wiki documentation page in dark mode](docs/screenshots/wiki-dark.png) |

| Home — mobile (dark) | Wiki — mobile (dark) |
| --- | --- |
| ![Home page on a mobile viewport in dark mode](docs/screenshots/home-mobile-dark.png) | ![Wiki page on a mobile viewport in dark mode](docs/screenshots/wiki-mobile-dark.png) |

## Highlights

- **ArchWiki-inspired documentation aesthetic** — text-first layout with numbered sections, reference tables, monospaced endpoints and field names, note/warning callouts, on-page table of contents, crisp 1px borders and solid surfaces.
- **System / Dark / Light theme** — three-way switcher in the sidebar, persisted in `localStorage` and synced live with `window.matchMedia('(prefers-color-scheme: dark)')`.
- **`/home` index** — responsive card grid with National Dex number, artwork and capitalized name; configurable list limit (100 default, 250 or 500); skeleton loading and error/retry states.
- **`/pokemon/:name` detail** — Pokémon and species endpoints fetched in parallel, abortable on unmount or route change; flat stat bars with numeric values, abilities (including hidden ones), deduplicated and sorted moves, and species metadata.
- **`/wiki` reference** — built-in documentation covering routes, PokéAPI endpoints, artwork resolution, detail view sections, theme behavior, author references and local development.
- **Resilient artwork** — primary JPG artwork, official PNG fallback on `onError`, and a flat Pokéball placeholder if both hosts are unavailable.
- **Author and copyright everywhere** — sidebar footer, global footer and the `/wiki` reference section all credit **Bahruz Mammadov** (`bahruzmammad`) with the line `© 2026 Bahruz Mammadov` and links to website, GitHub, LinkedIn and email.
- **Technical SEO** — build-time static prerendering of `/home`, `/wiki`, `/404` and 62 popular Pokémon entries with route-specific title, description, canonical, Open Graph/Twitter tags and Schema.org JSON-LD; a 1,353-URL XML sitemap; `robots.txt`; pre-paint theme boot; self-hosted Inter font; 1200×630 social card; web manifest and icon set.
- **Analytics and real-user performance** — [Vercel Web Analytics](https://vercel.com/docs/analytics) and [Speed Insights](https://vercel.com/docs/speed-insights) mounted with client-side route tracking; both are no-ops outside Vercel production.
- **Vercel-ready** — [`vercel.json`](vercel.json) adds clean URLs, real 404 status, SPA fallback for non-prerendered Pokémon routes, immutable asset caching and basic security headers.
- **Responsive shell** — fixed left sidebar on desktop; collapses into a flat top bar under 900px with navigation and the theme switcher still reachable.

## Design: ArchWiki aesthetic, zero gradients

The visual language is that of a technical wiki rather than a marketing site:

- **Typography** — self-hosted **Inter Variable** (Latin subset, 48 KB WOFF2, `font-display: swap`, SIL OFL license in `public/fonts/`) with a system sans-serif fallback stack for prose and headings; a system monospace stack (SF Mono, ui-monospace, Menlo, Consolas) for routes, API endpoints, field names, IDs, numeric stat values and section eyebrows. No third-party font requests are made.
- **Surfaces** — solid fills only. Inline code is a small bordered chip; tables have a shaded header row and hairline row separators; callouts are neutral boxes with a 3px colored left rule and an `i` / `!` marker.
- **Zero gradients** — there is no `linear-gradient`, `radial-gradient` or `conic-gradient` anywhere in the UI, including the loading states. The index skeleton pulses opacity, the detail loader is a flat ring spinner, and stat bars and hover states are solid colors.
- **Artwork frame** — both palettes use a light artwork tile (`artTile`) so the white-backed Pokémon Database JPG illustrations keep a clean, deliberate frame in dark mode too.

### Light and dark palettes

Both palettes are defined once in [`src/theme.js`](src/theme.js) and share typography, radii and layout tokens. Every component reads colors from the active styled-components theme, so switching restyles the whole document instantly.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `bg` | `#ffffff` | `#0f1318` | Page background |
| `surface` | `#ffffff` | `#151b22` | Panels, cards, tables |
| `sidebarBg` | `#f6f7f9` | `#131920` | Sidebar / mobile top bar |
| `border` | `#a2a9b1` | `#33404d` | Primary 1px borders |
| `borderSoft` | `#d9dee4` | `#242f3a` | Row dividers, subtle borders |
| `text` | `#202122` | `#e6ebf1` | Headings and body copy |
| `textSecondary` | `#54595d` | `#a7b2bf` | Lead paragraphs, labels |
| `accent` | `#3366cc` | `#6ea8ff` | Links, active states, stat bars |
| `codeBg` | `#f6f8fa` | `#1b232d` | Inline code, code blocks |
| `artTile` | `#f6f7f9` | `#eef1f5` | Artwork tile (light in both themes) |

### Theme modes: `system` · `dark` · `light`

Theme state lives in [`src/context/AppThemeProvider.jsx`](src/context/AppThemeProvider.jsx) with its context in [`src/context/themeContext.js`](src/context/themeContext.js).

| Preference | Stored value (`pokemon-wiki-theme`) | Resolved theme | Behavior |
| --- | --- | --- | --- |
| System | `system` | `dark` or `light` | Follows `prefers-color-scheme` and updates live when the OS setting changes. |
| Light | `light` | `light` | Always uses the light palette; ignores OS changes. |
| Dark | `dark` | `dark` | Always uses the dark palette; ignores OS changes. |

How it works:

1. The initial preference is read from `localStorage` under `pokemon-wiki-theme`; an invalid or missing value falls back to `system`. Storage access is wrapped in `try/catch` so private-mode restrictions do not break the app.
2. `AppThemeProvider` subscribes to `window.matchMedia('(prefers-color-scheme: dark)')` with an `addEventListener('change', …)` listener, updating `systemTheme` whenever the OS toggles. The listener is removed in the `useEffect` cleanup. A `storage` event listener keeps multiple tabs in sync.
3. The effective theme is `preference === 'system' ? systemTheme : preference`. The matching palette is passed to styled-components' `ThemeProvider`.
4. The resolved theme is mirrored to `<html data-theme="…">`, `color-scheme`, and the `<meta name="theme-color">` value so native controls, scrollbars and browser chrome match.
5. Selecting **System**, **Dark** or **Light** in the sidebar calls `setPreference`, which updates state and writes the value to `localStorage` (best-effort).

`GlobalStyle` ([`src/GlobalStyle.js`](src/GlobalStyle.js)) applies the resets, base typography, focus ring, selection color, scrollbar colors and inline code styling from the same theme. `prefers-reduced-motion` disables transitions and smooth scrolling.

## Routes

Routing uses `react-router-dom` (`BrowserRouter`) in [`src/App.jsx`](src/App.jsx).

| Route | View | Description |
| --- | --- | --- |
| `/` | `Navigate` | Redirects to `/home` with `replace`. |
| `/home` | `HomePage` | Index grid of Pokémon with a configurable limit of 100, 250 or 500. |
| `/pokemon/:name` | `PokemonDetailPage` | Stats, abilities, moves and species metadata for one Pokémon. Accepts a species name or National Dex number. |
| `/wiki` | `WikiPage` | Documentation and technical reference. |
| `*` | `NotFoundPage` | Flat 404 page with a link back to the Pokédex. |

Every route shares the fixed `Sidebar` and the site-wide `Footer`.

## Data layer and API

All requests go through a single Axios instance in [`src/api/pokeApi.js`](src/api/pokeApi.js) with `baseURL: 'https://pokeapi.co/api/v2'` and a 20-second timeout.

| Method | Endpoint | Used by | Notes |
| --- | --- | --- | --- |
| `GET` | `/pokemon?limit=100&offset=0` | `HomePage` | Limit is configurable: `DEFAULT_LIMIT = 100`, `LIST_LIMITS = [100, 250, 500]`. Each result is mapped to `{ id, name, image, fallbackImage }`. |
| `GET` | `/pokemon/:name` | `PokemonDetailPage` | Types, height, weight, base experience, base stats, abilities and moves. |
| `GET` | `/pokemon-species/:name` | `PokemonDetailPage` | Happiness, capture rate, color, growth rate, habitat, shape, baby/legendary/mythical flags, genus and flavor text. |

The detail view requests both endpoints with `Promise.all` and one shared `AbortSignal`, so a single `controller.abort()` in `useEffect` cleanup cancels both requests when navigating away. Late or canceled responses are ignored via an `active` flag and `isCanceled(error)`, preventing stale content from flashing when switching Pokémon quickly.

### Artwork resolution

1. **Primary** — `https://img.pokemondb.net/artwork/large/${name}.jpg`
2. **Fallback** — on `onError`, `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
3. **Placeholder** — if the fallback also fails, an inline Pokéball mark is rendered instead of a broken image.

`PokemonImage` ([`src/components/PokemonImage.jsx`](src/components/PokemonImage.jsx)) swaps at most once so a broken fallback cannot loop. Callers pass a `key` tied to the Pokémon so the fallback state resets when the entry changes. Grid artwork is lazy-loaded with `decoding="async"`; the detail hero is eager with `fetchPriority="high"`.

## SEO, prerendering and structured data

Crawlers and link unfurlers receive complete HTML without executing JavaScript. Metadata lives in one shared module, [`src/seo/site.js`](src/seo/site.js), used both by the runtime hook [`src/seo/usePageMeta.js`](src/seo/usePageMeta.js) and by the Node build scripts.

### Build pipeline

`bun run build` runs four steps:

| Step | Command | Output |
| --- | --- | --- |
| 1. Sitemap | `node scripts/generate-sitemap.mjs` | Fetches all 1,351 Pokémon names from PokéAPI and writes `public/sitemap.xml` with `/home`, `/wiki` and every `/pokemon/:name` URL (1,353 URLs). Falls back to the existing sitemap if PokéAPI is unreachable, so a network blip never breaks a deploy. |
| 2. Client bundle | `vite build` | `dist/index.html` plus content-hashed `dist/assets/`. |
| 3. SSR bundle | `vite build --ssr src/entry-server.jsx --outDir dist-ssr` | Node renderer (`dist-ssr/entry-server.js`) using `renderToString`, `StaticRouter` and styled-components `ServerStyleSheet`. |
| 4. Static prerender | `node scripts/prerender.mjs` | Route-specific HTML files with inlined SSR markup, critical styles, head tags and JSON-LD. |

Prerendered output (`cleanUrls` is intentionally off on Vercel so the Google verification `.html` file returns HTTP 200; clean URLs are real extensionless copies written alongside each `.html` file):

| File | URL | Notes |
| --- | --- | --- |
| `dist/index.html` | `/` | Client-side redirect to `/home`; canonical points to `/home`. |
| `dist/home` + `dist/home.html` | `/home` | SSR header, intro, popular-entry links and wiki link; card grid hydrates via PokéAPI. `/home.html` 308-redirects to `/home`. |
| `dist/wiki` + `dist/wiki.html` | `/wiki` | Full documentation rendered as static HTML. `/wiki.html` 308-redirects to `/wiki`. |
| `dist/pokemon/<name>` + `dist/pokemon/<name>.html` | `/pokemon/<name>` | 62 curated entries from `POPULAR_POKEMON` (starters through Paldea, fan favourites and legendaries) rendered with full stats, abilities, moves and species panels. The pruned payload is embedded as `#__POKEMON_PREFETCH__`, so the client's first render shows the same content immediately and skips a duplicate API request. |
| `dist/detail.html` | `/detail` and `/pokemon/*` (internal rewrite targets) | SPA shell for the remaining ~1,290 Pokémon entries: generic indexable metadata, then the route hook writes the real title, canonical, JSON-LD and switches unknown slugs to `noindex`. Direct requests to `/detail` or `/detail.html` receive `X-Robots-Tag: noindex, follow`. |
| `dist/404.html` | unmatched paths | Real HTTP 404 with `noindex, follow` and no canonical. |

### Per-route metadata and JSON-LD

| Route | Document title | Canonical | Robots | JSON-LD page type |
| --- | --- | --- | --- | --- |
| `/home` | `Pokémon Wiki — Pokédex, Stats, Abilities & Moves` | `/home` | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` | `CollectionPage` |
| `/wiki` | `Wiki & API Documentation · Pokémon Wiki` | `/wiki` | indexable | `TechArticle` (`og:type=article`) |
| `/pokemon/:name` | `<Name> — Stats, Abilities & Moves · Pokémon Wiki` | `/pokemon/<slug>` (numeric IDs canonicalize to the slug) | indexable, or `noindex, follow` when the entry does not exist | `ItemPage` |
| 404 | `Page not found · Pokémon Wiki` | none | `noindex, follow` | `WebPage` |

Each page emits a Schema.org `@graph` containing the `WebSite` (with alternate names such as “Pokémon Pokédex” and “PokeWiki”), the author `Person` (`Bahruz Mammadov`, links and email) and the page node. The home/description copy targets queries around *Pokémon Wiki*, *Pokédex*, *Pokémon stats*, *abilities*, *moves* and *PokéAPI*.

### Crawler files and assets

- [`public/robots.txt`](public/robots.txt) — allows all crawlers and points to the sitemap.
- [`public/sitemap.xml`](public/sitemap.xml) — generated before every build (base URL overridable with `SITE_URL`).
- [`public/og-image.png`](public/og-image.png) — flat 1200×630 Open Graph / Twitter card, plus `og:image:width/height/alt` and `twitter:card=summary_large_image`.
- Icon set (`favicon.ico`, `favicon.svg`, 16/32 PNG, 180 Apple touch icon, 192/512 PWA icons) and [`public/site.webmanifest`](public/site.webmanifest).
- `index.html` — full primary/OG/Twitter tags, preconnect hints for `pokeapi.co`, `img.pokemondb.net` and `raw.githubusercontent.com`, preloaded font, inline theme-boot script (applies saved/system theme before first paint), inline critical background colour and a `<noscript>` fallback.

### Indexing checklist

The production site is deployed at **https://pokemon-wiki-rho.vercel.app**. To get it indexed as fast as possible:

1. Verify the domain in [Google Search Console](https://search.google.com/search-console) using the HTML file method: `public/googled800d482789fd72e.html` (token `google-site-verification: googled800d482789fd72e.html`) is live at `https://pokemon-wiki-rho.vercel.app/googled800d482789fd72e.html` with HTTP 200. **Keep this file in `public/` permanently** — removing it can invalidate verification.
2. Submit `https://pokemon-wiki-rho.vercel.app/sitemap.xml` in Search Console.
3. Verify it in [Bing Webmaster Tools](https://www.bing.com/webmasters) and submit the same sitemap (Bing's index also powers DuckDuckGo).
4. Request indexing for `/home`, `/wiki` and a few key Pokémon pages; keep adding internal links/backlinks and fresh content.

Technical SEO can make the site crawlable, fast and unambiguous, but **no implementation can guarantee the #1 position** in Google or DuckDuckGo — rankings depend on competition, backlinks, domain history and freshness. A custom domain and sustained content/backlink work are the usual next steps.

## Analytics and speed

[`src/components/VercelObservability.jsx`](src/components/VercelObservability.jsx) renders both Vercel tools inside the router:

```jsx
<Analytics route={pathname} path={`${pathname}${search}`} />
<SpeedInsights route={pathname} />
```

- **Web Analytics** (`@vercel/analytics` 2) records pageviews and referrers. Passing `route` disables its automatic tracking, so the matching `path` is supplied to fire a pageview on initial load and on every SPA navigation.
- **Speed Insights** (`@vercel/speed-insights` 2) collects real-user Core Web Vitals (LCP, CLS, INP, TTFB) and tracks client-side route changes via `route`.
- Locally both components are no-ops; in production Vercel serves `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js`. Both scripts intentionally ignore headless/automation browsers.
- Web Analytics is enabled on the Vercel project with `vercel project web-analytics enable pokemon-wiki`; Speed Insights is active on the project by default. Check the Vercel dashboard → **Analytics** and **Speed Insights** for reports.
- Performance measures: self-hosted preloaded Inter (no render-blocking Google Fonts), preconnect to API/artwork origins, lazy + async images, high-priority hero artwork, immutable caching for hashed assets, prerendered HTML for instant first contentful paint and embedded prefetch data to avoid duplicate requests.

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 (plain JavaScript, React Compiler enabled via Vite plugin) |
| Build tool | Vite 8 |
| Routing | react-router-dom 7 |
| HTTP | axios 1.x |
| Styling | styled-components 6 (`ThemeProvider` + `createGlobalStyle`) |
| Linting | ESLint 10 with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` |
| Data | [PokéAPI v2](https://pokeapi.co/) |
| Artwork | [Pokémon Database](https://pokemondb.net/) JPGs, [PokeAPI sprites](https://github.com/PokeAPI/sprites) as fallback |
| SEO / prerender | `react-dom/server` `renderToString`, `StaticRouter`, styled-components `ServerStyleSheet`, Node build scripts |
| Analytics / RUM | `@vercel/analytics` 2, `@vercel/speed-insights` 2 |
| Font | Self-hosted Inter Variable, Latin subset (SIL OFL) |
| Hosting | Vercel (`vercel.json`, CLI 69 in devDependencies) |
| Package manager | Bun (lockfile: `bun.lock`); npm works too |

## Project structure

```text
pokemon/
├── docs/
│   └── screenshots/              # README screenshots (light/dark/mobile views)
│       ├── detail-dark.png
│       ├── detail-light.png
│       ├── home-dark.png
│       ├── home-light.png
│       ├── home-mobile-dark.png
│       ├── wiki-dark.png
│       ├── wiki-light.png
│       └── wiki-mobile-dark.png
├── public/
│   ├── fonts/
│   │   ├── Inter-LICENSE.txt     # SIL Open Font License
│   │   └── inter-latin-wght-normal.woff2
│   ├── apple-touch-icon.png      # 180×180
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon.ico
│   ├── favicon.svg               # Flat Pokéball favicon
│   ├── googled800d482789fd72e.html # Google Search Console verification (keep)
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── og-image.png              # 1200×630 Open Graph / Twitter card
│   ├── robots.txt                # Crawler rules + sitemap URL
│   ├── site.webmanifest          # PWA manifest
│   └── sitemap.xml               # Generated prebuild (1,353 URLs)
├── scripts/
│   ├── generate-sitemap.mjs      # Fetches PokéAPI list, writes public/sitemap.xml
│   └── prerender.mjs             # Static HTML + per-route head/JSON-LD for Vercel
├── src/
│   ├── api/
│   │   └── pokeApi.js            # Axios client, list/detail fetchers, error helpers
│   ├── components/
│   │   ├── Callout.jsx           # Note / warning callouts for the wiki
│   │   ├── CodeBlock.jsx         # Flat labeled code listings
│   │   ├── ErrorState.jsx        # Error panel with retry + home actions
│   │   ├── Footer.jsx            # Global footer: author links + copyright
│   │   ├── Loader.jsx            # Flat ring spinner
│   │   ├── Panel.jsx             # Bordered section panel for detail pages
│   │   ├── Pokeball.jsx          # Inline SVG mark (placeholder, 404, brand)
│   │   ├── PokemonCard.jsx       # Index card: number, framed art, name
│   │   ├── PokemonImage.jsx      # onError fallback chain, async decoding
│   │   ├── Sidebar.jsx           # Navigation, theme switcher, author footer
│   │   ├── StatBar.jsx           # Flat stat bar + numeric value
│   │   ├── ThemeIcon.jsx         # Monitor / moon / sun icons
│   │   ├── TypeBadge.jsx         # Type label with colored dot
│   │   └── VercelObservability.jsx # Web Analytics + Speed Insights route tracking
│   ├── context/
│   │   ├── AppThemeProvider.jsx  # system/dark/light state, localStorage, matchMedia
│   │   └── themeContext.js       # useThemeMode hook + context
│   ├── data/
│   │   └── author.js             # Author identity, links and copyright string
│   ├── pages/
│   │   ├── HomePage.jsx          # /home index with limit control + popular links
│   │   ├── NotFoundPage.jsx      # 404 view
│   │   ├── PokemonDetailPage.jsx # /pokemon/:name detail view (+ prerender prefetch)
│   │   └── WikiPage.jsx          # /wiki documentation
│   ├── seo/
│   │   ├── site.js               # Shared SEO constants, meta + JSON-LD builders
│   │   └── usePageMeta.js        # Runtime head/canonical/JSON-LD route hook
│   ├── utils/
│   │   └── format.js             # Name, ID, height/weight, stat formatting
│   ├── App.jsx                   # Layout shell + routes + footer
│   ├── entry-server.jsx          # Build-time SSR renderer
│   ├── GlobalStyle.js            # createGlobalStyle + @font-face reading theme tokens
│   ├── main.jsx                  # Entry: theme provider, router, embedded prefetch
│   └── theme.js                  # Light/dark palettes, fonts, radii, layout, storage key
├── .gitignore
├── .vercelignore                 # Keeps docs/dist out of CLI uploads
├── bun.lock
├── eslint.config.js
├── index.html                    # SEO head, JSON-LD, theme boot, font preload
├── package.json
├── vercel.json                   # Clean URLs, rewrite, cache + security headers
├── vite.config.js
└── README.md
```

## Getting started

Requirements: Node.js 20.19+ or Bun 1.x. The project was built and verified with Bun 1.4.5 and Node 26.

```bash
# 1. Install dependencies
bun install

# 2. Start the dev server with hot module reload
bun run dev
#    → http://localhost:5173

# 3. Lint all source files
bun run lint

# 4. Create the production build in dist/
#    (sitemap → client bundle → SSR bundle → static prerender)
bun run build

# 5. Regenerate only the sitemap (optional)
bun run sitemap

# 6. Preview the built SPA locally
bun run preview
#    → http://localhost:4173
```

With npm, the equivalent commands are `npm install`, `npm run dev`, `npm run lint`, `npm run build` and `npm run preview`.

> `bun run build` contacts PokéAPI to refresh the sitemap and prerender the 62 curated Pokémon entries. If the API is briefly unreachable, the build still succeeds (it reuses the existing sitemap and skips failed entries).

### Verify the build

```bash
bun run lint && bun run build
```

`vite preview` serves the SPA from `dist/index.html`, which is fine for checking the app UI, but it does not reproduce Vercel's routing (clean URLs, rewrites, redirects or 404 rules). To inspect the prerendered HTML and routing exactly as deployed, run `bun run deploy:preview` and open the preview URL (or `curl` the files in `dist/`).

Checklist:

- `/` redirects to `/home`; 100 cards render by default and switching to 250 or 500 reloads the grid.
- The sidebar switcher toggles **System**, **Dark** and **Light**; the choice persists across reloads, and **System** follows an OS light/dark change without reloading.
- `/pokemon/bulbasaur` shows the artwork, types, flavor text, Base Stats with numeric values, Abilities (including hidden), Species Info and Moves; its raw HTML already contains the title, canonical and panels, and the embedded payload prevents an API refetch.
- `/pokemon/25` loads through the fallback rewrite, renders Pikachu and canonicalizes to `/pokemon/pikachu`.
- `/wiki` shows all seven sections, reference tables, callouts, code blocks and a working table of contents.
- Unknown routes return a real HTTP 404 with `noindex`, and unknown Pokémon names switch to `noindex` in the browser.
- `/robots.txt` and `/sitemap.xml` are served, `/og-image.png` is 1200×630, and Vercel Analytics + Speed Insights scripts load in production.
- `© 2026 Bahruz Mammadov` and the four author links appear in the sidebar footer, the global footer and the `/wiki` reference section.

### Deploying to Vercel

The project is linked to Vercel (`bahruzmammad/pokemon-wiki`) and connected to the GitHub repository's `main` branch, so pushes auto-deploy to production at **https://pokemon-wiki-rho.vercel.app**. Manual commands (the `vercel` CLI is a devDependency, so `bun run` uses it directly):

```bash
bunx vercel whoami             # confirm auth
bun run vercel:link            # once: link this directory to pokemon-wiki (.vercel/ is gitignored)
bun run deploy:preview         # vercel --yes        → preview deployment
bun run deploy                 # vercel --prod --yes → production deployment

# Enable Web Analytics for the project (already done for pokemon-wiki)
bunx vercel project web-analytics enable pokemon-wiki --yes
```

[`vercel.json`](vercel.json) configures:

- `framework: vite`, `installCommand: bun install`, `buildCommand: bun run build`, `outputDirectory: dist`.
- `cleanUrls: false` and `trailingSlash: false` — the prerenderer writes both `name.html` and extensionless `name` copies, so `/home`, `/wiki` and `/pokemon/<name>` are served directly from real files with `Content-Type: text/html`. Keeping `cleanUrls` off is deliberate: with it on, Vercel 308-redirects every `.html` path, which would break Google's exact-file Search Console verification. Explicit 308 redirects send `/home.html → /home` and `/wiki.html → /wiki`.
- Rewrites `/detail → /detail.html` and `/pokemon/:path* → /detail.html` for the ~1,290 non-prerendered entries; static extensionless prerendered files take precedence over the rewrite.
- `dist/404.html` for unmatched routes with an HTTP 404 status.
- Headers: one-year immutable caching for `/assets/*` and `/fonts/*`, 7-day stale-while-revalidate for `/og-image.png`, `Content-Type: text/html; charset=utf-8` for the extensionless HTML pages, `X-Robots-Tag: noindex` on direct `/detail` and `/detail.html` requests, and `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy` on all responses.
- Google Search Console verification file (`public/googled800d482789fd72e.html`) is served at `/googled800d482789fd72e.html` with HTTP 200 and must remain in the repository.

[`.vercelignore`](.vercelignore) keeps `docs/`, `dist/` and `dist-ssr/` out of CLI uploads (the build runs on Vercel). Linking also creates `.env.local` (containing a local `VERCEL_OIDC_TOKEN`), which is already covered by `.gitignore`.

### Other static hosts

The app uses `BrowserRouter`, so on hosts other than Vercel configure a history fallback to `/index.html` (or to `/detail.html` for `/pokemon/*`), serve the extensionless `home`, `wiki`, `pokemon/*` files (with `Content-Type: text/html`) plus `404.html` and `detail.html`, and keep the `.html` variants accessible if you use those hosts' clean-URL features. The production bundle is emitted to `dist/`.

## Author & copyright

Designed, built and maintained by **Bahruz Mammadov** (`bahruzmammad`).

| Channel | Link |
| --- | --- |
| Website | [https://bahruzmammad.github.io/](https://bahruzmammad.github.io/) |
| GitHub | [https://github.com/bahruzmammad](https://github.com/bahruzmammad) |
| LinkedIn | [https://www.linkedin.com/in/bahruzmammad](https://www.linkedin.com/in/bahruzmammad) |
| Email | [bahruzmammadly@gmail.com](mailto:bahruzmammadly@gmail.com) |

**© 2026 Bahruz Mammadov.** All rights reserved.

## Attribution & disclaimer

- Pokémon data is provided by [PokéAPI](https://pokeapi.co/) (v2).
- Primary artwork is served by [Pokémon Database](https://pokemondb.net/); fallback official artwork comes from the [PokeAPI/sprites](https://github.com/PokeAPI/sprites) repository.
- Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc. This is an unofficial, non-commercial reference project and is not affiliated with or endorsed by any of them.

## Publishing with Git and GitHub CLI

The workspace already has a `main` branch and an `origin` remote pointing at `https://github.com/bahruzmammad/pokemon-wiki.git`. The general workflow is:

```bash
# Initialize and commit (first time only)
git init -b main
git add .
git commit -m "feat: finalize ArchWiki-style Pokémon Wiki"

# Option A — create a new public repo, add origin and push in one step
gh repo create pokemon-wiki --public --source=. --remote=origin --push

# Option B — push to an existing repository
git remote add origin https://github.com/bahruzmammad/pokemon-wiki.git   # only if origin is missing
git push -u origin main
```

Authenticate the GitHub CLI once with `gh auth login` if `gh auth status` reports that you are not logged in.

Useful repo metadata update after the first push:

```bash
gh repo edit bahruzmammad/pokemon-wiki \
  --description "ArchWiki-style Pokémon Wiki and Pokédex — React 19 + Vite 8, prerendered SEO, Vercel Analytics & Speed Insights" \
  --homepage "https://pokemon-wiki-rho.vercel.app" \
  --add-topic pokemon --add-topic pokedex --add-topic react --add-topic vite \
  --add-topic pokeapi --add-topic wiki --add-topic seo
```
