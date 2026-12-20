import { TYPES, clampInt, entryToResult, json, loadIndex, loadVocab, missingIndex, parseType } from "../_lib.js";

export const FIELDS = ["id", "name", "pack", "type", "category", "keywords", "preview_url", "download_url"];
const SORTS = ["relevance", "name", "pack"];

function editDistance(a, b, max) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > max) return max + 1;
  let prev = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    const cur = new Array(n + 1);
    cur[0] = i;
    let rowMin = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (cur[j] < rowMin) rowMin = cur[j];
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[n];
}

function expandToken(token, vocab) {
  const max = token.length >= 7 ? 2 : token.length >= 4 ? 1 : 0;
  if (!max) return [token];
  const candidates = [];
  for (const word of vocab) {
    if (Math.abs(word.length - token.length) > max) continue;
    const distance = editDistance(token, word, max);
    if (distance > 0 && distance <= max) candidates.push([distance, word]);
  }
  candidates.sort((a, b) => a[0] - b[0] || a[1].length - b[1].length);
  return [token, ...candidates.slice(0, 3).map(([, word]) => word)];
}

function scoreEntry(entry, groups, query, fuzzy) {
  const path = entry[0].toLowerCase();
  const name = entry[3].toLowerCase();
  const keywords = entry[4];
  const haystack = `${name} ${keywords} ${path}`;

  let score = 1;
  for (const group of groups) {
    let matched = null;
    for (const alternative of group) {
      if (haystack.includes(alternative)) {
        matched = alternative;
        break;
      }
    }
    if (!matched) return 0;
    if (fuzzy && matched !== group[0]) {
      score -= 4;
      if (name === matched) score += 10;
      else if (name.startsWith(matched)) score += 6;
    } else {
      if (name.includes(matched)) score += 5;
      if (keywords.includes(matched)) score += 3;
    }
  }

  if (query) {
    if (name === query) score += 100;
    else if (name.startsWith(query)) score += 60;
    else if (name.includes(query)) score += 40;
  }
  return Math.max(score, 1);
}

function collect(index, groups, query, type, pack, fuzzy) {
  const matches = [];
  for (const entry of index.entries) {
    if (type !== null && entry[2] !== type) continue;
    if (pack && index.packs[entry[1]].name !== pack) continue;
    const score = scoreEntry(entry, groups, query, fuzzy);
    if (score > 0) matches.push([score, entry]);
  }
  return matches;
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const query = (url.searchParams.get("q") || "").trim().toLowerCase();
  const tokens = query.split(/\s+/).filter(Boolean);
  const type = parseType(url.searchParams.get("type"));
  const pack = (url.searchParams.get("pack") || "").toLowerCase();
  const limit = clampInt(url.searchParams.get("limit"), 1, 100, 20);
  const offset = clampInt(url.searchParams.get("offset"), 0, Number.MAX_SAFE_INTEGER, 0);
  const sort = (url.searchParams.get("sort") || "relevance").toLowerCase();
  if (!SORTS.includes(sort)) return json({ error: "Invalid sort", allowed: SORTS }, 400);

  const fieldsParam = url.searchParams.get("fields");
  const requestedFields = fieldsParam
    ? fieldsParam.split(",").map((field) => field.trim()).filter(Boolean)
    : null;

  const index = await loadIndex(env, request);
  if (!index) return missingIndex();

  let groups = tokens.map((token) => [token]);
  let matches = collect(index, groups, query, type, pack, false);
  let fuzzy = false;

  if (!matches.length && tokens.length) {
    const vocab = await loadVocab(env, request);
    if (vocab) {
      const expanded = tokens.map((token) => expandToken(token, vocab));
      if (expanded.some((group) => group.length > 1)) {
        groups = expanded;
        matches = collect(index, groups, query, type, pack, true);
        fuzzy = matches.length > 0;
      }
    }
  }

  const byPath = (a, b) => (a[1][0] < b[1][0] ? -1 : a[1][0] > b[1][0] ? 1 : 0);
  if (sort === "name") {
    matches.sort(
      (a, b) =>
        a[1][3].toLowerCase().localeCompare(b[1][3].toLowerCase()) ||
        index.packs[a[1][1]].name.localeCompare(index.packs[b[1][1]].name) ||
        byPath(a, b),
    );
  } else if (sort === "pack") {
    matches.sort(
      (a, b) =>
        index.packs[a[1][1]].name.localeCompare(index.packs[b[1][1]].name) ||
        a[1][3].toLowerCase().localeCompare(b[1][3].toLowerCase()) ||
        byPath(a, b),
    );
  } else {
    matches.sort((a, b) => b[0] - a[0] || byPath(a, b));
  }

  const results = matches.slice(offset, offset + limit).map(([, entry]) => {
    const result = entryToResult(entry, index, url.origin);
    if (!requestedFields) return result;
    const trimmed = {};
    for (const field of FIELDS) if (requestedFields.includes(field)) trimmed[field] = result[field];
    return trimmed;
  });

  return json(
    {
      query,
      type: type === null ? "all" : TYPES[type],
      pack: pack || "all",
      fuzzy,
      sort,
      fields: requestedFields,
      total: matches.length,
      limit,
      offset,
      results,
    },
    200,
    { "cache-control": "public, max-age=300" },
  );
}
