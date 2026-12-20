# Free Svg Api

A free, API-ready collection of SVG icons, illustrations and flags — **79,003 SVGs** in
9 icon packs, 25 illustration categories and 2 flag packs, organised in clean
lowercase-kebab folders so every asset has a predictable, URL-friendly path.

**Progress:** 79,003 / 79,003 SVGs committed (100.0%)

> The SVGs are served through the jsDelivr CDN, and a small dependency-free API
> layer (`functions/`, Cloudflare Pages Functions) provides search, packs,
> random and download endpoints. See [API](#api) below.

## Stats

| Collection      | Packs | SVGs          |
| --------------- | ----: | ------------: |
| `icons/`        |     9 |        64,406 |
| `illustrations/`|    25 |        14,041 |
| `flags/`        |     2 |           556 |
| **Total**       |  **36** |   **79,003** |

## Folder structure

```
.
├── icons/                      # 64,406 SVGs, flat per pack
│   ├── bootstrap/              #  2,078
│   ├── eva/                    #    490
│   ├── fluent/                 # 19,207
│   ├── iconoir/                #  1,671
│   ├── material-symbols/       # 15,207
│   ├── phosphor/               #  9,072
│   ├── remix/                  #  3,188
│   ├── solara/                 #  7,401
│   └── tabler/                 #  6,092
├── illustrations/              # 14,041 SVGs, grouped by theme
│   ├── ai-machine-learning/    #   114
│   ├── business-finance/       #   789
│   ├── career-office/          #   420
│   ├── communication-messaging/#   557
│   ├── data-analytics/         #   463
│   ├── design-creative/        #   610
│   ├── development-coding/     #   312
│   ├── ecommerce-shopping/     #   376
│   ├── education-learning/     #   669
│   ├── entertainment-media/    #   608
│   ├── events-celebration/     #   323
│   ├── files-documents/        #   387
│   ├── fitness-sports/         #   643
│   ├── food-drink/             #   395
│   ├── health-wellness/        #   689
│   ├── home-lifestyle/         #   746
│   ├── marketing-social-media/ #   336
│   ├── miscellaneous/          #     2
│   ├── mobile-web/             #   662
│   ├── nature-environment/     # 1,200
│   ├── people-relationships/   # 1,620
│   ├── productivity-organization/ # 909
│   ├── science-space/          #   199
│   ├── security-privacy/       #   216
│   └── travel-transportation/  #   796
├── flags/                      # 556 SVGs (278 flags x 2 formats)
│   ├── lipis-4x3/              # 4:3 ratio flags
│   ├── lipis-1x1/              # 1:1 square flags
│   └── country-names.json      # ISO code -> country name map
├── functions/                  # Cloudflare Pages Functions (the API)
│   ├── _lib.js                 #   shared helpers (URLs, index loading)
│   ├── _middleware.js          #   CORS
│   └── api/                    #   /api, /api/search, /api/packs, /api/random, /api/download
├── public/                     # Pages output dir
│   ├── index.html              #   search UI
│   ├── docs.html               #   API documentation
│   ├── privacy.html            #   privacy policy
│   ├── terms.html              #   terms of use
│   ├── license.html            #   license
│   ├── 404.html                #   not-found page
│   ├── style.css               #   shared styles
│   └── api/data/index.json     #   generated search index (gitignored)
├── scripts/
│   └── build-index.mjs         # scans the SVGs and generates the index
├── package.json                # scripts only - no dependencies
├── .gitignore                  # ignores .DS_Store, .wrangler/, generated index
├── LICENSE                     # MIT (see License below)
└── README.md
```

## Icon packs

| Folder | Pack | SVGs | Status |
| ------ | ---- | ---: | ------ |
| `icons/bootstrap/` | Bootstrap Icons | 2,078 | ✅ |
| `icons/eva/` | Eva Icons | 490 | ✅ |
| `icons/fluent/` | Fluent UI System Icons | 19,207 | ✅ |
| `icons/iconoir/` | Iconoir | 1,671 | ✅ |
| `icons/material-symbols/` | Material Symbols | 15,207 | ✅ |
| `icons/phosphor/` | Phosphor Icons | 9,072 | ✅ |
| `icons/remix/` | Remix Icon | 3,188 | ✅ |
| `icons/solara/` | Solara | 7,401 | ✅ |
| `icons/tabler/` | Tabler Icons | 6,092 | ✅ |

Icon files are flat inside each pack and already use lowercase-kebab names,
e.g. `icons/bootstrap/0-circle-fill.svg`, `icons/tabler/abacus.svg`
(names vary by pack — browse the folder).

## Illustration categories

| Folder | SVGs | Status |
| ------ | ---: | ------ |
| `illustrations/ai-machine-learning/` | 114 | ✅ |
| `illustrations/business-finance/` | 789 | ✅ |
| `illustrations/career-office/` | 420 | ✅ |
| `illustrations/communication-messaging/` | 557 | ✅ |
| `illustrations/data-analytics/` | 463 | ✅ |
| `illustrations/design-creative/` | 610 | ✅ |
| `illustrations/development-coding/` | 312 | ✅ |
| `illustrations/ecommerce-shopping/` | 376 | ✅ |
| `illustrations/education-learning/` | 669 | ✅ |
| `illustrations/entertainment-media/` | 608 | ✅ |
| `illustrations/events-celebration/` | 323 | ✅ |
| `illustrations/files-documents/` | 387 | ✅ |
| `illustrations/fitness-sports/` | 643 | ✅ |
| `illustrations/food-drink/` | 395 | ✅ |
| `illustrations/health-wellness/` | 689 | ✅ |
| `illustrations/home-lifestyle/` | 746 | ✅ |
| `illustrations/marketing-social-media/` | 336 | ✅ |
| `illustrations/miscellaneous/` | 2 | ✅ |
| `illustrations/mobile-web/` | 662 | ✅ |
| `illustrations/nature-environment/` | 1,200 | ✅ |
| `illustrations/people-relationships/` | 1,620 | ✅ |
| `illustrations/productivity-organization/` | 909 | ✅ |
| `illustrations/science-space/` | 199 | ✅ |
| `illustrations/security-privacy/` | 216 | ✅ |
| `illustrations/travel-transportation/` | 796 | ✅ |

Illustration files are flat inside each category and use lowercase-kebab names,
e.g. `illustrations/ai-machine-learning/artificial-intelligence.svg`,
`illustrations/science-space/astronaut-rafiki.svg` (browse the folder).

## Flag packs

| Folder | SVGs | Format | Status |
| ------ | ---: | ------ | ------ |
| `flags/lipis-4x3/` | 278 | 4:3 | ✅ |
| `flags/lipis-1x1/` | 278 | 1:1 | ✅ |

Flags come from [flag-icons](https://flagicons.lipis.dev/) by Panayiotis
Lipiridis (MIT, see `flags/LICENSES-lipis-flag-icons.txt`). File names are ISO
3166-1 alpha-2 codes (`us.svg`, `gb-eng.svg`); the full names live in
`flags/country-names.json` and are searchable through the API.


## Usage

No build step — reference the SVGs by path:

```html
<!-- Icon -->
<img src="icons/bootstrap/0-circle-fill.svg" alt="0 circle fill icon" width="24" height="24">

<!-- Illustration -->
<img src="illustrations/science-space/astronaut-amico.svg" alt="">
```

```css
.hero {
  background-image: url("illustrations/events-celebration/4th-of-july-amico.svg");
}
```

Or inline the SVG contents directly in your markup/component when you need to
recolor them (icons use `currentColor` where the source pack does).

## API

The SVGs are served by the jsDelivr CDN (free, effectively unlimited
bandwidth); the JSON API runs as Cloudflare Pages Functions. A search UI is
served at `/` and full API documentation at `/docs`.

| Endpoint | Description |
| -------- | ----------- |
| `GET /api/search?q=&type=&pack=&limit=&offset=&sort=&fields=` | Keyword search over names, keywords and paths, with a typo-tolerant fallback (`fuzzy: true` in the response). `type`: `icon` or `illustration`. `limit`: 1–100 (default 20). `sort`: `relevance`, `name`, `pack`. `fields`: comma-separated result fields. |
| `GET /api/suggest?q=&type=&limit=` | Autocomplete: matching names with counts (default 10, max 25). |
| `GET /api/packs` | All packs with counts, categories and a sample preview. |
| `GET /api/random?type=` | A random SVG. |
| `GET /api/download?path=&color=` | The SVG with `Content-Disposition: attachment` (forces a file download). `color`: optional hex color to recolor the SVG (fill/stroke/stop-color). |
| `GET /api` | Endpoint documentation. |

Every search result includes two ready-to-use URLs:

- `preview_url` — jsDelivr CDN URL, renders inline in `<img>`, CSS or a browser
  tab: `https://cdn.jsdelivr.net/gh/alitechstack/Free-Svg-Api@main/<path>`
- `download_url` — the `/api/download` URL, which saves the file with its
  original filename.

Example:

```bash
curl "https://<your-domain>/api/search?q=rocket&type=illustration&limit=3"
```

### Local development

```bash
npm run build   # generate public/api/data/index.json
npm run dev     # build + wrangler pages dev public
```

### Deployment

Connect this repository to Cloudflare Pages with:

- Build command: `node scripts/build-index.mjs`
- Output directory: `public`

The search index is generated at build time, so it is not committed
(`public/api/data/` is gitignored). jsDelivr needs no deployment step - it
serves the SVGs straight from the GitHub repository.

## Adding a pack

1. Add it under `icons/{pack-name}/`, `illustrations/{category-name}/` or
   `flags/{pack-name}/` using lowercase-kebab (drop redundant
   `-svg`/`-illustrations`/`-free` suffixes).
2. Illustration files are flat inside their category folder and use
   lowercase-kebab names.
3. Update the counts/tables in this README and rebuild the search index
   (`npm run build`).

## License

MIT — see [LICENSE](LICENSE).

> **Third-party artwork:** the icon and illustration packs in this repository
> are works by their respective original authors, included here as a
> collection. This repository's MIT license covers the repository itself;
> it does not replace the original authors' terms for their artwork. Pack
> names are trademarks of their respective owners and are used only to
> identify the source packs. Before commercial use or redistribution of any
> specific pack, check that pack's original license/source terms. No
> warranty is provided for the assets.

