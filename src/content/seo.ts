import { pages, services, site } from "./site";
import { graphFor, pageUrl, serviceEntity } from "./jsonld";

export type Seo = {
  path: string; title: string; fullTitle: string; description: string; url: string;
  noindex: boolean; json: string;
};

/** Everything that goes in <head> for a path. Used by the browser hook and by the prerender script. */
export function seoForPath(path: string): Seo {
  const page = pages.find((p) => p.path === path);
  const home = path === "/";
  const title = page ? page.title : "Page not found";
  const description = page ? page.description : "This page does not exist on the Sidona Green website.";
  const fullTitle = home ? `${site.name}: ${site.tagline}` : `${title} | ${site.name}`;
  const crumbs = home || !page ? [] : [{ name: "Home", path: "/" }, ...(path.startsWith("/services/") ? [{ name: "Services", path: "/services" }] : []), { name: title, path }];
  const slug = path.startsWith("/services/") ? path.slice(10) : "";
  const extra = slug && services.some((s) => s.slug === slug) ? [serviceEntity(slug)] : [];
  const noindex = !page;
  const url = pageUrl(path);
  return { path, title, fullTitle, description, url, noindex, json: JSON.stringify(graphFor({ path, title: fullTitle, description }, crumbs, extra)) };
}

export function metaTags(s: Seo): [string, string, string][] {
  const image = `${site.url}${site.ogImage}`;
  return [
    ["name", "description", s.description],
    ["name", "robots", s.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"],
    ["property", "og:type", "website"],
    ["property", "og:site_name", site.name],
    ["property", "og:locale", "en_GB"],
    ["property", "og:title", s.fullTitle],
    ["property", "og:description", s.description],
    ["property", "og:url", s.url],
    ["property", "og:image", image],
    ["property", "og:image:alt", `${site.name} logo on a photograph of a large tree`],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", s.fullTitle],
    ["name", "twitter:description", s.description],
    ["name", "twitter:image", image],
  ];
}
