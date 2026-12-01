import { useEffect } from "react";
import { site } from "@/content/site";
import { graphFor, pageUrl } from "@/content/jsonld";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
}

type Opts = { title: string; description: string; path: string; crumbs?: { name: string; path: string }[]; extra?: object[]; noindex?: boolean; home?: boolean };

/** Title, description, canonical, Open Graph, Twitter and JSON-LD for the current page. */
export function useSeo({ title, description, path, crumbs = [], extra = [], noindex = false, home = false }: Opts) {
  useEffect(() => {
    const full = home ? `${site.name}: ${site.tagline}` : `${title} | ${site.name}`;
    const url = pageUrl(path);
    const image = `${site.url}${site.ogImage}`;
    document.title = full;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", site.name);
    setMeta("property", "og:locale", "en_GB");
    setMeta("property", "og:title", full);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:alt", `${site.name} logo on a photograph of a large tree`);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", full);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = url;
    let ld = document.head.querySelector<HTMLScriptElement>("script#ld-json");
    if (!ld) { ld = document.createElement("script"); ld.id = "ld-json"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify(graphFor({ path, title: full, description }, crumbs, extra));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path, noindex, home]);
}
