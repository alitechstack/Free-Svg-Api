import { CDN_BASE, json } from "../_lib.js";

export async function onRequestGet({ request }) {
  const origin = new URL(request.url).origin;
  return json({
    name: "Free SVG API",
    description: "Free SVG icons and illustrations served from the alitechstack/Free-Svg-Api repository.",
    endpoints: {
      search: `${origin}/api/search?q=rocket&type=illustration&pack=science-space&limit=20&offset=0`,
      packs: `${origin}/api/packs`,
      random: `${origin}/api/random?type=icon`,
      download: `${origin}/api/download?path=icons/bootstrap/0-circle-fill.svg`,
    },
    params: {
      q: "keyword query (matches names, keywords and paths)",
      type: "icon | illustration (optional)",
      pack: "pack name, e.g. science-space (optional)",
      limit: "1-100, default 20",
      offset: "pagination offset, default 0",
    },
    preview_url: `${CDN_BASE}icons/bootstrap/0-circle-fill.svg`,
  });
}
