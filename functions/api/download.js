import { CDN_BASE, RAW_BASE, corsHeaders, encodePath, json } from "../_lib.js";

const PATH_RE = /^(icons|illustrations)\/[a-z0-9-]+\/(?:[^/]+\/)*[^/]+\.svg$/i;

export async function onRequest({ request }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return json({ error: "Method not allowed" }, 405, { allow: "GET, HEAD" });
  }

  const url = new URL(request.url);
  const path = url.searchParams.get("path") || "";
  if (!PATH_RE.test(path) || path.includes("..") || path.startsWith("/")) {
    return json({ error: "Invalid path", hint: "Use a path like icons/bootstrap/0-circle-fill.svg" }, 400);
  }

  const encoded = encodePath(path);
  let upstream = await fetch(CDN_BASE + encoded);
  if (!upstream.ok) upstream = await fetch(RAW_BASE + encoded);
  if (!upstream.ok) return json({ error: "SVG not found", path }, 404);

  const filename = path.split("/").pop();
  const ascii = filename.replace(/[^\x20-\x7E]/g, "_").replace(/["\\]/g, "");
  const headers = {
    "content-type": "image/svg+xml",
    "content-disposition": `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
    "cache-control": "public, max-age=86400",
    ...corsHeaders,
  };

  return new Response(request.method === "HEAD" ? null : upstream.body, { status: 200, headers });
}
