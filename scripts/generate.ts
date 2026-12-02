// Generates sitemap.xml, sitemap.txt, robots.txt, llms.txt and llms-full.txt from src/content.
// Run: npx tsx scripts/generate.ts (done automatically by `npm run build`)
import fs from "node:fs";
import { about, founder, pages, services, site, stats } from "../src/content/site";
import { regions, locations } from "../src/content/experience";
import { publications, videos } from "../src/content/media";
import { pageUrl } from "../src/content/jsonld";

const out = (f: string, t: string) => fs.writeFileSync(`public/${f}`, t);
const u = (p: string) => pageUrl(p);

// lastmod: set per page when content changes. Dates below are the last content edit of each page.
const lastmod: Record<string, string> = Object.fromEntries(pages.map((p) => [p.path, p.lastmod ?? site.buildDate]));

out("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>\n    <loc>${u(p.path)}</loc>\n    <lastmod>${lastmod[p.path]}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`).join("\n")}
</urlset>
`);
out("sitemap.txt", pages.map((p) => u(p.path)).join("\n") + "\n");

// Crawler policy. Search indexing and AI retrieval/answer bots are allowed. Model-training crawlers are disallowed
// (a decision for the owner to confirm). Identifiers verified against each vendor's documentation, see README.
const allow = ["Googlebot", "Bingbot", "DuckDuckBot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot"];
const train = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider", "meta-externalagent"];
out("robots.txt", `# Sidona Green
# Search engines and AI search/answer assistants: allowed.
${allow.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n")}
# Crawlers that collect content to train AI models: not allowed.
${train.map((b) => `User-agent: ${b}\nDisallow: /\n`).join("\n")}
User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`);

const svc = services.map((s) => `- [${s.title}](${u("/services/" + s.slug)}): ${s.short}`).join("\n");
out("llms.txt", `# ${site.name}

> ${site.description} Founded by ${founder.name}. Based in London, UK.

${about.paragraphs[0]}

## Key pages

- [Home](${u("/")}): what Sidona Green does and who it works with
- [Services](${u("/services")}): overview of the five services
- [About](${u("/about")}): the company and its founder, ${founder.name}
- [Global Experience](${u("/global-experience")}): ${locations.length} countries and territories of engagement, by region
- [Media](${u("/media")}): videos and press coverage
- [Contact](${u("/contact")}): enquiry form and contact details

## Services

${svc}

## Founder

- ${founder.name}, ${founder.jobTitle}: over 20 years of experience in financial services and strategy consulting. [LinkedIn](${site.linkedin})

## International experience

- ${locations.length} countries and territories: ${regions.map((r) => `${r.title.replace(/ \(.*\)/, "")} (${r.countries.join(", ")})`).join("; ")}.

## Contact and facts

- Email: ${site.email}
- Phone: ${site.phone}
- Address: ${site.addressLine}
- Company number ${site.companyNumber} (England and Wales)
- Clients: ${about.audiences.join(", ")}
- Website designed by [${site.credit.name}](${site.credit.url})

## Optional

- [Full content in Markdown](${site.url}/llms-full.txt)
- [Privacy](${u("/privacy")})
- [Sitemap](${u("/sitemap")})
`);

const dm = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
out("llms-full.txt", `# ${site.name}

> ${site.description}

Source: ${site.url}/ (canonical). This file is generated from the website's content.

## About

${about.paragraphs.join("\n\n")}

Clients: ${about.audiences.join(", ")}.

### At a glance

${stats.map((s) => `- ${s.value}: ${s.label}`).join("\n")}

## Founder: ${founder.name}

${founder.bio.join("\n\n")}

Areas of expertise: ${founder.expertise.join("; ")}.

LinkedIn: ${site.linkedin}

## Services

${services.map((s) => `### ${s.title}

URL: ${u("/services/" + s.slug)}

${s.intro}

${s.scopeHeading}:

${s.scope.map((x) => `- ${x}`).join("\n")}

${s.closing}${s.link ? `\n\n${s.link.label}: ${s.link.url}` : ""}`).join("\n\n")}

## International experience

${locations.length} countries and territories.

${regions.map((r) => `### ${r.title}\n\n${r.countries.map((c) => `- ${c}`).join("\n")}`).join("\n\n")}

## Media

### Videos

${videos.map((v) => `- [${v.title}](${v.url}): ${v.description}`).join("\n")}

### Press coverage

${publications.map((p) => `- ${dm(p.date)}: [${p.title}](${p.url}) (${p.description})`).join("\n")}

## Contact

- Email: ${site.email}
- Phone: ${site.phone}
- Address: ${site.addressLine}
- Enquiry form: ${u("/contact")}
- LinkedIn: ${site.linkedin}
- Company number ${site.companyNumber}, England and Wales: ${site.companyUrl}

## Privacy

Enquiries sent through the contact form are emailed to ${site.email} (via FormSubmit) and used only to reply. The site uses no analytics or advertising cookies. Full notice: ${u("/privacy")}

Website designed by ${site.credit.name} (${site.credit.url}).
`);
console.log("generated sitemap.xml, sitemap.txt, robots.txt, llms.txt, llms-full.txt");
