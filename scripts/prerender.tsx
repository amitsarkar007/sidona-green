// Build-time static rendering: writes dist/<route>/index.html with real content, head tags and JSON-LD.
// Runs after `vite build`. No browser needed. Run: npx tsx scripts/prerender.tsx
import fs from "node:fs";
import React from "react";
import path from "node:path";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "../src/App";
import { pages } from "../src/content/site";
import { metaTags, seoForPath } from "../src/content/seo";

const dist = path.resolve("dist");
let template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Strip the static head tags the SPA shell carries; each page gets its own.
template = template
  .replace(/\s*<title>[\s\S]*?<\/title>/, "")
  .replace(/\s*<link rel="canonical"[^>]*>/g, "")
  .replace(/\s*<meta (?:name|property)="(?:description|robots|author|language|og:[^"]*|twitter:[^"]*)"[^>]*>/g, "")
  .replace(/\s*<!--\s*(SEO Meta Tags|Open Graph \/ Facebook|Twitter Card|WhatsApp sharing)\s*-->/g, "");

function render(route: string, outFile: string, seoPath: string) {
  const seo = seoForPath(seoPath);
  const head = [
    `<title>${esc(seo.fullTitle)}</title>`,
    ...metaTags(seo).map(([a, k, c]) => `<meta ${a}="${k}" content="${esc(c)}" />`),
    `<link rel="canonical" href="${seo.url}" />`,
    `<script type="application/ld+json" id="ld-json">${seo.json.replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
  const html = renderToString(<StaticRouter location={route}><App /></StaticRouter>);
  const out = template.replace("</head>", `    ${head}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file = path.join(dist, outFile);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
}

for (const p of pages) render(p.path, p.path === "/" ? "index.html" : `${p.path.slice(1)}/index.html`, p.path);
render("/this-page-does-not-exist", "404.html", "/404");
console.log(`prerendered ${pages.length} pages + 404.html`);
