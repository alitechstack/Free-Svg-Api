import { json, loadIndex, previewUrl } from "../_lib.js";

export async function onRequestGet({ request, env }) {
  const index = await loadIndex(env, request);
  if (!index) {
    return json(
      { error: "Search index unavailable", hint: "Run `node scripts/build-index.mjs` before deploying." },
      503,
    );
  }

  const samples = new Array(index.packs.length).fill(null);
  for (const entry of index.entries) {
    if (!samples[entry[1]]) samples[entry[1]] = previewUrl(entry[0]);
  }

  return json(
    {
      total: index.entries.length,
      packs: index.packs.map((pack, i) => ({ ...pack, preview_url: samples[i] })),
    },
    200,
    { "cache-control": "public, max-age=3600" },
  );
}
