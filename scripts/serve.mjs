// Minimal static server that behaves like Netlify for the prerendered build: /x -> /x/index.html, unknown -> 404.html (status 404).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve("dist");
const port = Number(process.env.PORT || 4173);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".woff2": "font/woff2" };
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/index.html") { res.writeHead(301, { Location: "/" }); return res.end(); }
  if (p !== "/" && !p.endsWith("/") && !path.extname(p) && fs.existsSync(path.join(root, p, "index.html"))) { res.writeHead(301, { Location: p + "/" }); return res.end(); }
  let f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  else if (!fs.existsSync(f) && fs.existsSync(f + "/index.html")) f = f + "/index.html";
  let status = 200;
  if (!fs.existsSync(f)) { f = path.join(root, "404.html"); status = 404; }
  res.writeHead(status, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log("serving dist on", port));
