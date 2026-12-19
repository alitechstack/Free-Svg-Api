import { entryToResult, json, loadIndex, parseType } from "../_lib.js";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const type = parseType(url.searchParams.get("type"));

  const index = await loadIndex(env, request);
  if (!index) {
    return json(
      { error: "Search index unavailable", hint: "Run `node scripts/build-index.mjs` before deploying." },
      503,
    );
  }

  const pool = type === null ? index.entries : index.entries.filter((entry) => entry[2] === type);
  if (!pool.length) return json({ error: "No SVGs found" }, 404);

  const entry = pool[Math.floor(Math.random() * pool.length)];
  return json(entryToResult(entry, index, url.origin), 200, { "cache-control": "no-store" });
}
