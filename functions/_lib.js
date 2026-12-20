export const REPO = "alitechstack/Free-Svg-Api";
export const BRANCH = "main";
export const CDN_BASE = `https://cdn.jsdelivr.net/gh/${REPO}@${BRANCH}/`;
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`;
export const INDEX_PATH = "/api/data/index.json";
export const VOCAB_PATH = "/api/data/vocab.json";
export const TYPES = ["icon", "illustration", "flag"];

export const corsHeaders = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, HEAD, OPTIONS",
  "access-control-allow-headers": "Content-Type",
  "access-control-max-age": "86400",
};

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...corsHeaders,
      ...headers,
    },
  });
}

export function encodePath(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

export function previewUrl(path) {
  return CDN_BASE + encodePath(path);
}

export function downloadUrl(origin, path) {
  return `${origin}/api/download?path=${encodeURIComponent(path)}`;
}

export function categoryOf(path) {
  const parts = path.split("/");
  return parts.length > 3 ? parts.slice(2, -1).join("/") : "";
}

export function clampInt(value, min, max, fallback) {
  const n = Number.parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function parseType(value) {
  const v = (value || "").toLowerCase();
  if (v.startsWith("icon")) return 0;
  if (v.startsWith("illustr")) return 1;
  if (v.startsWith("flag")) return 2;
  return null;
}

export function entryToResult(entry, index, origin) {
  const [path, packIdx, typeIdx, name, keywords] = entry;
  return {
    id: path,
    name,
    pack: index.packs[packIdx].name,
    type: TYPES[typeIdx],
    category: categoryOf(path),
    keywords: keywords ? keywords.split(" ") : [],
    preview_url: previewUrl(path),
    download_url: downloadUrl(origin, path),
  };
}

const memoryCache = new Map();

export async function loadData(env, request, path) {
  if (memoryCache.has(path)) return memoryCache.get(path);
  const version = env?.CF_PAGES_COMMIT_SHA || "dev";
  const url = new URL(`${path}?v=${version}`, request.url);
  const cache = globalThis.caches?.default;
  if (cache) {
    const hit = await cache.match(url);
    if (hit) {
      const data = await hit.json();
      memoryCache.set(path, data);
      return data;
    }
  }
  const res = env?.ASSETS ? await env.ASSETS.fetch(url) : await fetch(url);
  if (!res.ok) return null;
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  memoryCache.set(path, data);
  if (cache) {
    await cache.put(
      url,
      new Response(text, {
        headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" },
      }),
    );
  }
  return data;
}

export function loadIndex(env, request) {
  return loadData(env, request, INDEX_PATH);
}

export function loadVocab(env, request) {
  return loadData(env, request, VOCAB_PATH);
}

export function missingIndex() {
  return json(
    { error: "Search index unavailable", hint: "Run `node scripts/build-index.mjs` before deploying." },
    503,
  );
}
