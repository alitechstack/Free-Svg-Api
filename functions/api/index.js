import { CDN_BASE, json } from "../_lib.js";

export async function onRequestGet({ request }) {
  const origin = new URL(request.url).origin;
  return json({
    name: "Free SVG API",
    description: "Free SVG icons and illustrations served from the alitechstack/Free-Svg-Api repository.",
    endpoints: {
      search: `${origin}/api/search?q=rocket&type=illustration&limit=20&sort=relevance&fields=id,name,preview_url`,
      suggest: `${origin}/api/suggest?q=rock&limit=10`,
      packs: `${origin}/api/packs`,
      random: `${origin}/api/random?type=icon`,
      download: `${origin}/api/download?path=icons/bootstrap/0-circle-fill.svg&color=5aa9ff`,
    },
    params: {
      q: "keyword query (matches names, keywords and paths; typo-tolerant fallback)",
      type: "icon | illustration | flag (optional)",
      pack: "pack name, e.g. science-space (optional)",
      limit: "1-100, default 20 (suggest: 1-25, default 10)",
      offset: "pagination offset, default 0",
      sort: "relevance | name | pack (search only, default relevance)",
      fields: "comma-separated result fields: id,name,pack,type,category,keywords,preview_url,download_url",
      color: "hex color to recolor an SVG on download, e.g. 5aa9ff or #ff0000",
    },
    preview_url: `${CDN_BASE}icons/bootstrap/0-circle-fill.svg`,
  });
}
