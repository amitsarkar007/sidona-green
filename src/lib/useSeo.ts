import { useEffect } from "react";
import { metaTags, seoForPath } from "@/content/seo";

function setMeta(attr: string, key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
}

/** Applies title, description, canonical, Open Graph, Twitter and JSON-LD for a route (client-side navigation). */
export function useSeo(path: string) {
  useEffect(() => {
    const s = seoForPath(path);
    document.title = s.fullTitle;
    metaTags(s).forEach(([a, k, c]) => setMeta(a, k, c));
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = s.url;
    let ld = document.head.querySelector<HTMLScriptElement>("script#ld-json");
    if (!ld) { ld = document.createElement("script"); ld.id = "ld-json"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = s.json;
  }, [path]);
}
