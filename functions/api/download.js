import { CDN_BASE, RAW_BASE, corsHeaders, encodePath, json } from "../_lib.js";

const PATH_RE = /^(icons|illustrations|flags)\/[a-z0-9-]+\/(?:[^/]+\/)*[^/]+\.svg$/i;
const COLOR_ATTR_RE = /\b(fill|stroke|stop-color)="([^"]*)"/gi;
const COLOR_CSS_RE = /\b(fill|stroke|stop-color)\s*:\s*([^;}]+)/gi;

function normalizeColor(value) {
  const v = value.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(v)) return `#${v.split("").map((c) => c + c).join("")}`.toLowerCase();
  if (/^[0-9a-f]{6}$/i.test(v)) return `#${v.toLowerCase()}`;
  return null;
}

function recolor(svg, color) {
  let changed = false;
  const replaceValue = (value) =>
    value
      .replace(/#[0-9a-f]{3,8}\b/gi, () => {
        changed = true;
        return color;
      })
      .replace(/rgba?\([^)]*\)/gi, () => {
        changed = true;
        return color;
      })
      .replace(/currentColor/gi, () => {
        changed = true;
        return color;
      });

  const out = svg
    .replace(COLOR_ATTR_RE, (match, attr, value) => `${attr}="${replaceValue(value)}"`)
    .replace(COLOR_CSS_RE, (match, attr, value) => `${attr}:${replaceValue(value)}`);

  return changed ? out : out.replace(/<svg\b/, `<svg fill="${color}"`);
}

export async function onRequest({ request }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return json({ error: "Method not allowed" }, 405, { allow: "GET, HEAD" });
  }

  const url = new URL(request.url);
  const path = url.searchParams.get("path") || "";
  if (!PATH_RE.test(path) || path.includes("..") || path.startsWith("/")) {
    return json({ error: "Invalid path", hint: "Use a path like icons/bootstrap/0-circle-fill.svg" }, 400);
  }

  const colorParam = url.searchParams.get("color");
  let color = null;
  if (colorParam !== null) {
    color = normalizeColor(colorParam);
    if (!color) {
      return json({ error: "Invalid color", hint: "Use a hex color like 5aa9ff or #ff0000" }, 400);
    }
  }

  const encoded = encodePath(path);
  let upstream = await fetch(CDN_BASE + encoded);
  if (!upstream.ok) upstream = await fetch(RAW_BASE + encoded);
  if (!upstream.ok) return json({ error: "SVG not found", path }, 404);

  const baseName = path.split("/").pop().replace(/\.svg$/i, "");
  const outName = `${baseName}${color ? `-${color.slice(1)}` : ""}.svg`;
  const ascii = outName.replace(/[^\x20-\x7E]/g, "_").replace(/["\\]/g, "");
  const headers = {
    "content-type": "image/svg+xml",
    "content-disposition": `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(outName)}`,
    "cache-control": "public, max-age=86400",
    ...corsHeaders,
  };

  if (request.method === "HEAD") return new Response(null, { status: 200, headers });

  const body = color ? recolor(await upstream.text(), color) : upstream.body;
  return new Response(body, { status: 200, headers });
}
