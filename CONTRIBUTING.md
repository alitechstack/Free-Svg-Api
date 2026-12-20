# Contributing

Thanks for helping grow the collection. There are a few ways to contribute:

- **Request a pack** - open an issue with the "Pack request" template.
- **Report a bug** - broken API response, bad SVG, wrong preview URL, UI glitch.
- **Submit a pack or code change** - open a pull request.

## Adding a pack

1. Put it under `icons/{pack-name}/` or `illustrations/{category-name}/`:
   - lowercase-kebab folder names, drop redundant `-svg` / `-illustrations` / `-free` suffixes
   - icon files are flat inside the pack folder
   - illustration files are flat inside the category folder
2. File names must be lowercase-kebab (spaces become `-`).
3. Check the pack's license first - see [Licensing](#licensing) below.
4. Update the counts and tables in `README.md`.
5. Rebuild the search index and sanity-check it:

```bash
npm run build
npm run dev   # http://localhost:8788
```

## Licensing

Only submit packs you are allowed to redistribute.

- The repository code is MIT licensed, but the artwork stays under the
  original author's terms.
- In your pull request, state the pack's source URL and license.
- Do not submit packs with unclear or restrictive licenses (e.g. all-rights-reserved
  commercial packs).
- Pack names are trademarks of their owners - use them only to identify the source.

## Development

No dependencies are required - Node.js 18+ is enough.

```bash
npm run build   # scan the SVGs and generate public/api/data/index.json + vocab.json
npm run dev     # build, then run the API locally with wrangler pages dev
npm run deploy  # deploy public/ to Cloudflare Pages
```

Layout:

- `functions/` - Cloudflare Pages Functions (the API). Shared helpers live in `functions/_lib.js`.
- `scripts/build-index.mjs` - index and vocabulary generator.
- `public/` - static site: search UI, docs, legal pages, shared `style.css`.

Try the endpoints:

```bash
curl "http://localhost:8788/api/search?q=rocket&type=illustration&limit=3&sort=name&fields=id,name"
curl "http://localhost:8788/api/suggest?q=rock"
curl "http://localhost:8788/api/download?path=icons/bootstrap/0-circle-fill.svg&color=5aa9ff"
```

## Commit style

Conventional commits, e.g.:

```
feat(illustrations): add zanzi pack (50 SVGs)
fix(api): version the index cache by deployment commit
docs: update counts for 78,447 SVGs and category taxonomy
```

## Pull request checklist

- [ ] The pack's source and license are stated
- [ ] Folder and file names are lowercase-kebab
- [ ] `npm run build` succeeds and the index counts look right
- [ ] README counts/tables are updated
- [ ] The API endpoints still return 200 locally
