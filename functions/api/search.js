import { TYPES, entryToResult, json, loadIndex, parseType } from "../_lib.js";

function clampInt(value, min, max, fallback) {
  const n = Number.parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function scoreEntry(entry, tokens, query) {
  const path = entry[0].toLowerCase();
  const name = entry[3].toLowerCase();
  const keywords = entry[4];
  const haystack = `${name} ${keywords} ${path}`;

  for (const token of tokens) {
    if (!haystack.includes(token)) return 0;
  }

  let score = 1;
  if (!query) return score;
  if (name === query) score += 100;
  else if (name.startsWith(query)) score += 60;
  else if (name.includes(query)) score += 40;
  for (const token of tokens) {
    if (name.includes(token)) score += 5;
    if (keywords.includes(token)) score += 3;
  }
  return score;
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const query = (url.searchParams.get("q") || "").trim().toLowerCase();
  const tokens = query.split(/\s+/).filter(Boolean);
  const type = parseType(url.searchParams.get("type"));
  const pack = (url.searchParams.get("pack") || "").toLowerCase();
  const limit = clampInt(url.searchParams.get("limit"), 1, 100, 20);
  const offset = clampInt(url.searchParams.get("offset"), 0, Number.MAX_SAFE_INTEGER, 0);

  const index = await loadIndex(env, request);
  if (!index) {
    return json(
      { error: "Search index unavailable", hint: "Run `node scripts/build-index.mjs` before deploying." },
      503,
    );
  }

  const matches = [];
  for (const entry of index.entries) {
    if (type !== null && entry[2] !== type) continue;
    if (pack && index.packs[entry[1]].name !== pack) continue;
    const score = scoreEntry(entry, tokens, query);
    if (score > 0) matches.push([score, entry]);
  }
  matches.sort((a, b) => b[0] - a[0] || (a[1][0] < b[1][0] ? -1 : a[1][0] > b[1][0] ? 1 : 0));

  const results = matches.slice(offset, offset + limit).map(([, entry]) => entryToResult(entry, index, url.origin));
  return json(
    {
      query,
      type: type === null ? "all" : TYPES[type],
      pack: pack || "all",
      total: matches.length,
      limit,
      offset,
      results,
    },
    200,
    { "cache-control": "public, max-age=300" },
  );
}
