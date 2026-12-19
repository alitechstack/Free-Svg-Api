# Free Svg Api

A free, API-ready collection of SVG icons and illustrations — **65,780 SVGs** in
9 icon packs and 29 illustration packs, organised in clean lowercase-kebab
folders so every asset has a predictable, URL-friendly path.

**Progress:** 65,780 / 65,780 SVGs committed (100.0%)

> The SVGs are served through the jsDelivr CDN, and a small dependency-free API
> layer (`functions/`, Cloudflare Pages Functions) provides search, packs,
> random and download endpoints. See [API](#api) below.

## Stats

| Collection      | Packs | SVGs          |
| --------------- | ----: | ------------: |
| `icons/`        |     9 |        64,406 |
| `illustrations/`|    29 |         1,374 |
| **Total**       |  **38** |   **65,780** |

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
├── illustrations/              # 1,374 SVGs, grouped by type
│   ├── andy/                   # scenes/
│   ├── angle/                  # scenes/
│   ├── blues/                  # scenes/
│   ├── claude-mascot-pack/     # (flat)
│   ├── clippy-christmas/       # scenes/
│   ├── color-app/              # scenes/
│   ├── daily/                  # characters/, elements/
│   ├── doodle-hand-drawn-goodle/          # (flat)
│   ├── doodle-pop-colorful-activities/    # (flat)
│   ├── drawink-peace/          # scenes/
│   ├── figure-ecology/         # scenes/
│   ├── ghost-builder/          # characters/, elements/, scenes/
│   ├── grain-reframed/         # scenes/
│   ├── halftone/               # scenes/
│   ├── halloween/              # scenes/
│   ├── hannah-social-issues/   # scenes/
│   ├── hipster/                # backgrounds/, scenes/
│   ├── loomies/                # scenes/
│   ├── loomies-2/              # scenes/
│   ├── noodle/                 # scenes/
│   ├── occupation/             # scenes/
│   ├── oneline-halloween-special/         # (flat)
│   ├── outlinetone-people/     # scenes/
│   ├── overlap-status/         # scenes/
│   ├── product-hunt/           # scenes/
│   ├── sharpie-valentine/      # scenes/
│   ├── viralo-christmas/       # (flat)
│   ├── white-christmas/        # scenes/
│   └── zanzi/                  # scenes/
├── functions/                  # Cloudflare Pages Functions (the API)
│   ├── _lib.js                 #   shared helpers (URLs, index loading)
│   ├── _middleware.js          #   CORS
│   └── api/                    #   /api, /api/search, /api/packs, /api/random, /api/download
├── public/                     # Pages output dir
│   ├── index.html              #   demo search UI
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

## Illustration packs

| Folder | SVGs | Subfolders | Status |
| ------ | ---: | ---------- | ------ |
| `illustrations/andy/` | 70 | `scenes/` | ✅ |
| `illustrations/angle/` | 80 | `scenes/` | ✅ |
| `illustrations/blues/` | 60 | `scenes/` | ✅ |
| `illustrations/claude-mascot-pack/` | 75 | — | ✅ |
| `illustrations/clippy-christmas/` | 31 | `scenes/` | ✅ |
| `illustrations/color-app/` | 25 | `scenes/` | ✅ |
| `illustrations/daily/` | 50 | `characters/`, `elements/` | ✅ |
| `illustrations/doodle-hand-drawn-goodle/` | 25 | — | ✅ |
| `illustrations/doodle-pop-colorful-activities/` | 40 | — | ✅ |
| `illustrations/drawink-peace/` | 25 | `scenes/` | ✅ |
| `illustrations/figure-ecology/` | 25 | `scenes/` | ✅ |
| `illustrations/ghost-builder/` | 165 | `characters/`, `elements/`, `scenes/` | ✅ |
| `illustrations/grain-reframed/` | 25 | `scenes/` | ✅ |
| `illustrations/halftone/` | 25 | `scenes/` | ✅ |
| `illustrations/halloween/` | 25 | `scenes/` | ✅ |
| `illustrations/hannah-social-issues/` | 25 | `scenes/` | ✅ |
| `illustrations/hipster/` | 124 | `backgrounds/`, `scenes/` | ✅ |
| `illustrations/loomies/` | 39 | `scenes/` | ✅ |
| `illustrations/loomies-2/` | 67 | `scenes/` | ✅ |
| `illustrations/noodle/` | 50 | `scenes/` | ✅ |
| `illustrations/occupation/` | 50 | `scenes/` | ✅ |
| `illustrations/oneline-halloween-special/` | 25 | — | ✅ |
| `illustrations/outlinetone-people/` | 99 | `scenes/` | ✅ |
| `illustrations/overlap-status/` | 25 | `scenes/` | ✅ |
| `illustrations/product-hunt/` | 13 | `scenes/` | ✅ |
| `illustrations/sharpie-valentine/` | 25 | `scenes/` | ✅ |
| `illustrations/viralo-christmas/` | 25 | — | ✅ |
| `illustrations/white-christmas/` | 11 | `scenes/` | ✅ |
| `illustrations/zanzi/` | 50 | `scenes/` | ✅ |

Illustration file names keep the original descriptive names from their source
packs (category + keywords, e.g.
`illustrations/andy/scenes/Achievement and Success _ achievement, success, ….svg`).
They contain spaces and commas, so URL-encode them when referencing directly
from a browser (many browsers/static hosts handle this automatically).


## Usage

No build step — reference the SVGs by path:

```html
<!-- Icon -->
<img src="icons/bootstrap/0-circle-fill.svg" alt="0 circle fill icon" width="24" height="24">

<!-- Illustration -->
<img src="illustrations/noodle/scenes/business _ start up, launch, rocket, travel, transportation, speed, express, man, people.svg" alt="">
```

```css
.hero {
  background-image: url("illustrations/white-christmas/scenes/holidays and occasions _ christmas, winter, santa, children, claus, tree, season, man, holiday.svg");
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
| `GET /api/search?q=&type=&pack=&limit=&offset=` | Keyword search over names, keywords and paths. `type`: `icon` or `illustration`. `limit`: 1–100 (default 20). |
| `GET /api/packs` | All packs with counts, categories and a sample preview. |
| `GET /api/random?type=` | A random SVG. |
| `GET /api/download?path=` | The SVG with `Content-Disposition: attachment` (forces a file download). |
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

1. Add it under `icons/{pack-name}/` or `illustrations/{pack-name}/` using
   lowercase-kebab (drop redundant `-svg`/`-illustrations`/`-free` suffixes).
2. For illustrations, group files into `scenes/`, `characters/`, `elements/`
   and/or `backgrounds/` when the source pack has those groupings; leave flat
   otherwise.
3. Update the counts/tables in this README.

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

