export const REPO = "alitechstack/Free-Svg-Api";
export const BRANCH = "main";
export const CDN_BASE = `https://cdn.jsdelivr.net/gh/${REPO}@${BRANCH}/`;
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`;
export const INDEX_PATH = "/api/data/index.json";
export const TYPES = ["icon", "illustration"];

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

export function parseType(value) {
  const v = (value || "").toLowerCase();
  if (v.startsWith("icon")) return 0;
  if (v.startsWith("illustr")) return 1;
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

let memoryIndex = null;

export async function loadIndex(env, request) {
  if (memoryIndex) return memoryIndex;
  const version = env?.CF_PAGES_COMMIT_SHA || "dev";
  const url = new URL(`${INDEX_PATH}?v=${version}`, request.url);
  const cache = globalThis.caches?.default;
  if (cache) {
    const hit = await cache.match(url);
    if (hit) {
      memoryIndex = await hit.json();
      return memoryIndex;
    }
  }
  const res = env?.ASSETS ? await env.ASSETS.fetch(url) : await fetch(url);
  if (!res.ok) return null;
  const text = await res.text();
  try {
    memoryIndex = JSON.parse(text);
  } catch {
    return null;
  }
  if (cache) {
    await cache.put(
      url,
      new Response(text, {
        headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" },
      }),
    );
  }
  return memoryIndex;
}
