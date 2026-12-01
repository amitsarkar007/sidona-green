// Generates src/content/worldmap.json: a static SVG world map (no tiles, no third-party requests).
// Run: node scripts/build-map.mjs   (inputs: world-atlas, src/content/experience.ts)
import fs from "node:fs";
import { createRequire } from "node:module";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
const require = createRequire(import.meta.url);
const topo = JSON.parse(fs.readFileSync(require.resolve("world-atlas/countries-110m.json"), "utf8"));
const src = fs.readFileSync("src/content/experience.ts", "utf8");
const locs = JSON.parse(src.slice(src.indexOf("= [", src.indexOf("locations")) + 2, src.lastIndexOf("];") + 1));
const alias = { "United States": "United States of America" };
const names = new Set(locs.map((l) => alias[l.name] ?? l.name));
const W = 1000, H = 500;
const countries = feature(topo, topo.objects.countries).features.filter((f) => f.properties.name !== "Antarctica");
const proj = geoNaturalEarth1().fitExtent([[6, 6], [W - 6, H - 6]], { type: "FeatureCollection", features: countries });
const path = geoPath(proj).digits(1);
const land = countries.filter((f) => !names.has(f.properties.name)).map((f) => path(f)).filter(Boolean).join("");
const hit = countries.filter((f) => names.has(f.properties.name));
const found = new Set(hit.map((f) => f.properties.name));
const engaged = hit.map((f) => path(f)).join("");
const missing = [...names].filter((n) => !found.has(n));
const dots = locs.map((l) => { const [x, y] = proj([l.lng, l.lat]); return { name: l.name, x: +x.toFixed(1), y: +y.toFixed(1), polygon: found.has(alias[l.name] ?? l.name) }; });
fs.writeFileSync("src/content/worldmap.json", JSON.stringify({ viewBox: `0 0 ${W} ${H}`, land, engaged, dots }));
console.log("polygons for", found.size, "of", names.size, "missing:", missing.join(", "));
