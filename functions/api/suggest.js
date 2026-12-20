import { TYPES, clampInt, json, loadIndex, missingIndex, parseType } from "../_lib.js";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const query = (url.searchParams.get("q") || "").trim().toLowerCase();
  const type = parseType(url.searchParams.get("type"));
  const limit = clampInt(url.searchParams.get("limit"), 1, 25, 10);

  if (!query) return json({ query: "", type: "all", suggestions: [] });

  const index = await loadIndex(env, request);
  if (!index) return missingIndex();

  const counts = new Map();
  for (const entry of index.entries) {
    if (type !== null && entry[2] !== type) continue;
    const name = entry[3].toLowerCase();
    if (name.includes(query)) counts.set(name, (counts.get(name) || 0) + 1);
  }

  const suggestions = [...counts.entries()]
    .map(([text, count]) => ({ text, count }))
    .sort(
      (a, b) =>
        Number(b.text.startsWith(query)) - Number(a.text.startsWith(query)) ||
        b.count - a.count ||
        a.text.localeCompare(b.text),
    )
    .slice(0, limit);

  return json(
    { query, type: type === null ? "all" : TYPES[type], suggestions },
    200,
    { "cache-control": "public, max-age=300" },
  );
}
