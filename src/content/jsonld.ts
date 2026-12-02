import { about, founder, services, site, type Page } from "./site";

export const ids = {
  org: `${site.url}/#organization`,
  person: `${site.url}/#founder`,
  website: `${site.url}/#website`,
};
const abs = (p: string) => (p.startsWith("http") ? p : `${site.url}${p}`);
// Netlify serves prerendered pages as /path/ (it redirects /path to /path/), so canonical URLs carry the trailing slash.
export const pageUrl = (path: string) => (path === "/" ? site.url + "/" : `${site.url}${path}/`);

export function entities() {
  return [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ids.org,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: abs(site.logo),
      image: abs(site.ogImage),
      description: site.description,
      email: site.email,
      telephone: site.phone,
      address: { "@type": "PostalAddress", streetAddress: site.address.street, postalCode: site.address.postcode, addressLocality: site.address.city, addressCountry: site.address.countryCode },
      founder: { "@id": ids.person },
      sameAs: [site.linkedin],
      knowsAbout: ["ESG", "Sustainable finance", "Climate risk assessment", "Net Zero transition", "Impact measurement"],
      audience: about.audiences.map((a) => ({ "@type": "Audience", audienceType: a })),
      identifier: { "@type": "PropertyValue", propertyID: "Companies House number", value: site.companyNumber },
    },
    {
      "@type": "Person",
      "@id": ids.person,
      name: founder.name,
      jobTitle: founder.jobTitle,
      image: abs(founder.image),
      worksFor: { "@id": ids.org },
      sameAs: [site.linkedin],
      description: founder.bio[0],
    },
    { "@type": "WebSite", "@id": ids.website, url: site.url, name: site.name, inLanguage: "en-GB", publisher: { "@id": ids.org } },
  ];
}

export function graphFor(page: { path: string; title: string; description: string }, crumbs: { name: string; path: string }[], extra: object[] = []) {
  const url = pageUrl(page.path);
  const graph: object[] = [
    ...entities(),
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.description, inLanguage: "en-GB", isPartOf: { "@id": ids.website }, about: { "@id": ids.org } },
    ...extra,
  ];
  if (crumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: pageUrl(c.path) })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function serviceEntity(slug: string) {
  const s = services.find((x) => x.slug === slug)!;
  return { "@type": "Service", "@id": `${pageUrl("/services/" + slug)}#service`, name: s.title, description: s.intro, provider: { "@id": ids.org }, url: pageUrl("/services/" + slug), areaServed: "Worldwide" };
}
export type { Page };
