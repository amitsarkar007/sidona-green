# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> pages, metadata and structured data >> /about: loads, has unique title, description, canonical, JSON-LD
- Location: tests/site.spec.ts:10:5

# Error details

```
Error: expect(received).toBeLessThanOrEqual(expected)

Expected: <= 200
Received:    210
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - link "Skip to main content" [ref=e5] [cursor=pointer]:
      - /url: "#main"
    - generic [ref=e6]:
      - link "Sidona Green home" [ref=e7] [cursor=pointer]:
        - /url: /
        - img "Sidona Green Consulting" [ref=e8]
      - navigation "Main" [ref=e9]:
        - link "Home" [ref=e10] [cursor=pointer]:
          - /url: /
        - link "Services" [ref=e11] [cursor=pointer]:
          - /url: /services
        - link "About" [ref=e12] [cursor=pointer]:
          - /url: /about
        - link "Global Experience" [ref=e13] [cursor=pointer]:
          - /url: /global-experience
        - link "Media" [ref=e14] [cursor=pointer]:
          - /url: /media
        - group "Colour theme" [ref=e15]:
          - button "Light theme" [ref=e16] [cursor=pointer]
          - button "Dark theme" [ref=e23] [cursor=pointer]
          - button "Use system theme" [pressed] [ref=e26] [cursor=pointer]
        - link "Get in touch" [ref=e29] [cursor=pointer]:
          - /url: /contact
  - main [ref=e30]:
    - generic [ref=e32]:
      - navigation "Breadcrumb" [ref=e33]:
        - list [ref=e34]:
          - listitem [ref=e35]:
            - link "Home" [ref=e36] [cursor=pointer]:
              - /url: /
          - listitem [ref=e37]:
            - generic [aria-hidden] [ref=e38]: /
            - generic [ref=e39]: About
      - paragraph [ref=e40]: About
      - heading "Helping finance move to ESG and climate resilience" [level=1] [ref=e41]
    - generic [ref=e43]:
      - generic [ref=e44]:
        - paragraph [ref=e45]: Sidona Green is dedicated to helping financial institutions and corporations navigate the evolving landscape of ESG and climate finance. With a deep commitment to sustainability and resilience, our work centers on integrating environmental, social, and governance (ESG) principles into core business and investment strategies.
        - paragraph [ref=e46]: We support banks, impact investors, microfinance institutions (MFIs) and non-banking financial companies (NBFCs) in their Net-Zero transitions including climate risk assessments, and the measurement of financial emissions and developing strategies to build their green portfolios. Sidona Green also offers bespoke training and workshops on ESG integration and climate measurement/reporting teams with the knowledge and tools to drive meaningful change in their organisations.
        - paragraph [ref=e47]: With deep expertise and a hands-on approach, Sidona Green is your partner on the journey toward sustainable finance and climate resilience.
      - complementary "Sidona Green at a glance" [ref=e48]:
        - paragraph [ref=e49]: At a glance
        - generic [ref=e50]:
          - generic [ref=e51]:
            - term [ref=e52]: "27"
            - definition [ref=e53]: countries and territories of engagement
          - generic [ref=e54]:
            - term [ref=e55]: 20+
            - definition [ref=e56]: years of experience of the founder in financial services and strategy consulting
          - generic [ref=e57]:
            - term [ref=e58]: Company number
            - definition [ref=e59]: Company number 14679269, registered in England and Wales
    - generic [ref=e61]:
      - paragraph [ref=e62]: Founder
      - heading "Kongkona Sarma" [level=2] [ref=e63]
      - generic [ref=e64]:
        - img "Kongkona Sarma, founder of Sidona Green" [ref=e66]
        - generic [ref=e67]:
          - generic [ref=e68]:
            - paragraph [ref=e69]: Sidona Green was founded by Kongkona Sarma, a seasoned expert with over 20 years of experience in the financial services industry and strategy consulting. It brings a global perspective grounded in practical, on-the-ground implementation.
            - paragraph [ref=e70]: With extensive experience in sustainable finance and impact measurement, Kongkona has worked with a diverse range of financial institutions including impact investors, MFIs, sovereign wealth funds, and asset management firms to integrate ESG considerations into their core strategies and investment decisions. Her expertise encompasses ESG reporting standards, climate taxonomies, and impact management frameworks, helping organizations navigate their sustainability journeys with practical, actionable insights.
          - heading "Areas of expertise" [level=3] [ref=e71]
          - list [ref=e72]:
            - listitem [ref=e73]: ESG reporting standards
            - listitem [ref=e74]: Climate taxonomies
            - listitem [ref=e75]: Impact management frameworks
            - listitem [ref=e76]: Sustainable finance
            - listitem [ref=e77]: Impact measurement
          - link "Kongkona Sarma on LinkedIn (opens in a new tab)" [ref=e78] [cursor=pointer]:
            - /url: https://uk.linkedin.com/in/kongkonasarma
            - text: Kongkona Sarma on LinkedIn
            - generic [ref=e79]: (opens in a new tab)
    - generic [ref=e81]:
      - generic [ref=e82]:
        - heading "International engagements" [level=2] [ref=e83]
        - paragraph [ref=e84]: Work in 27 countries and territories across Europe, Asia, Africa, North America and South America.
      - link "Global experience" [ref=e85] [cursor=pointer]:
        - /url: /global-experience
  - contentinfo [ref=e88]:
    - generic [ref=e89]:
      - generic [ref=e90]:
        - img "Sidona Green Consulting" [ref=e91]
        - paragraph [ref=e92]: We are a niche consulting advisory company providing advisory services to help your company to be sustainable.
        - generic [ref=e93]:
          - link "LinkedIn" [ref=e94] [cursor=pointer]:
            - /url: https://uk.linkedin.com/in/kongkonasarma
          - link "WhatsApp" [ref=e99] [cursor=pointer]:
            - /url: https://wa.me/447736497010
      - generic [ref=e102]:
        - heading "Quick links" [level=3] [ref=e103]
        - list [ref=e104]:
          - listitem [ref=e105]:
            - link "Home" [ref=e106] [cursor=pointer]:
              - /url: /
          - listitem [ref=e107]:
            - link "Services" [ref=e108] [cursor=pointer]:
              - /url: /services
          - listitem [ref=e109]:
            - link "About" [ref=e110] [cursor=pointer]:
              - /url: /about
          - listitem [ref=e111]:
            - link "Global Experience" [ref=e112] [cursor=pointer]:
              - /url: /global-experience
          - listitem [ref=e113]:
            - link "Media" [ref=e114] [cursor=pointer]:
              - /url: /media
          - listitem [ref=e115]:
            - link "Contact" [ref=e116] [cursor=pointer]:
              - /url: /contact
          - listitem [ref=e117]:
            - link "Privacy" [ref=e118] [cursor=pointer]:
              - /url: /privacy
          - listitem [ref=e119]:
            - link "Sitemap" [ref=e120] [cursor=pointer]:
              - /url: /sitemap
      - generic [ref=e121]:
        - heading "Contact" [level=3] [ref=e122]
        - list [ref=e123]:
          - listitem [ref=e124]: 20-22 Wenlock Road, N1 7GU, London, UK
          - listitem [ref=e128]:
            - link "kongkona@sidonaconsulting.co.uk" [ref=e132] [cursor=pointer]:
              - /url: mailto:kongkona@sidonaconsulting.co.uk
          - listitem [ref=e133]:
            - link "+44 7736 497010" [ref=e136] [cursor=pointer]:
              - /url: tel:+447736497010
    - generic [ref=e138]:
      - paragraph [ref=e139]:
        - text: © Sidona Green 2026 | All Rights Reserved | Company number
        - link "14679269" [ref=e140] [cursor=pointer]:
          - /url: https://find-and-update.company-information.service.gov.uk/company/14679269
      - paragraph [ref=e141]:
        - text: Website designed by
        - link "A2JS Technologies" [ref=e142] [cursor=pointer]:
          - /url: https://a2js.tech
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | import AxeBuilder from "@axe-core/playwright";
  3   | import fs from "node:fs";
  4   | import { pages, services } from "../src/content/site";
  5   | 
  6   | const paths = pages.map((p) => p.path);
  7   | 
  8   | test.describe("pages, metadata and structured data", () => {
  9   |   for (const p of pages) {
  10  |     test(`${p.path}: loads, has unique title, description, canonical, JSON-LD`, async ({ page }) => {
  11  |       const errors: string[] = [];
  12  |       page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  13  |       page.on("pageerror", (e) => errors.push(String(e)));
  14  |       const res = await page.goto(p.path);
  15  |       expect(res?.status()).toBe(200);
  16  |       await expect(page.locator("h1")).toHaveCount(1);
  17  |       const title = await page.title();
  18  |       expect(title.length).toBeGreaterThan(10);
  19  |       const desc = await page.locator('meta[name="description"]').getAttribute("content");
  20  |       expect(desc && desc.length).toBeGreaterThan(40);
> 21  |       expect(desc!.length).toBeLessThanOrEqual(200);
      |                            ^ Error: expect(received).toBeLessThanOrEqual(expected)
  22  |       const canon = await page.locator('link[rel="canonical"]').getAttribute("href");
  23  |       expect(canon).toBe(p.path === "/" ? "https://sidonaconsulting.co.uk/" : `https://sidonaconsulting.co.uk${p.path}`);
  24  |       expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toMatch(/^https:\/\/sidonaconsulting\.co\.uk\//);
  25  |       const ld = JSON.parse((await page.locator("script#ld-json").textContent())!);
  26  |       const types = ld["@graph"].flatMap((n: { "@type": string | string[] }) => [n["@type"]].flat());
  27  |       for (const t of ["Organization", "ProfessionalService", "Person", "WebSite", "WebPage"]) expect(types).toContain(t);
  28  |       if (p.path !== "/") expect(types).toContain("BreadcrumbList");
  29  |       if (p.path.startsWith("/services/")) expect(types).toContain("Service");
  30  |       expect(errors, errors.join("\n")).toEqual([]);
  31  |     });
  32  |   }
  33  |   test("titles and descriptions are unique", async ({ request }) => {
  34  |     const titles = new Set<string>(), descs = new Set<string>();
  35  |     for (const p of paths) {
  36  |       const html = await (await request.get(p)).text();
  37  |       titles.add(html.match(/<title>(.*?)<\/title>/)![1]);
  38  |       descs.add(html.match(/name="description" content="(.*?)"/)![1]);
  39  |     }
  40  |     expect(titles.size).toBe(paths.length);
  41  |     expect(descs.size).toBe(paths.length);
  42  |   });
  43  |   test("unknown URL returns the custom 404 page with status 404 in the built files", async () => {
  44  |     const html = fs.readFileSync("dist/404.html", "utf8");
  45  |     expect(html).toContain("That page could not be found");
  46  |     expect(html).toContain("noindex");
  47  |   });
  48  | });
  49  | 
  50  | test.describe("works without JavaScript", () => {
  51  |   test.use({ javaScriptEnabled: false });
  52  |   const must: Record<string, string[]> = {
  53  |     "/": ["Building a more", "Kongkona Sarma", "ESG Consultancy", "27", "kongkona@sidonaconsulting.co.uk", "Global Experience"],
  54  |     "/about": ["Kongkona Sarma", "microfinance institutions"],
  55  |     "/global-experience": ["Turkmenistan", "Saint Lucia", "United Kingdom"],
  56  |     "/services/esg-consultancy": ["GRI, SASB, TCFD"],
  57  |     "/contact": ["20-22 Wenlock Road", "+44 7736 497010"],
  58  |   };
  59  |   for (const [p, texts] of Object.entries(must)) {
  60  |     test(`${p} content is present`, async ({ page }) => {
  61  |       await page.goto(p);
  62  |       const body = await page.locator("body").innerText();
  63  |       for (const t of texts) expect(body).toContain(t);
  64  |     });
  65  |   }
  66  | });
  67  | 
  68  | test.describe("navigation", () => {
  69  |   test("desktop nav reaches every main page", async ({ page }) => {
  70  |     await page.setViewportSize({ width: 1280, height: 800 });
  71  |     await page.goto("/");
  72  |     for (const name of ["Services", "About", "Global Experience", "Media", "Contact"]) {
  73  |       await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name, exact: true }).click();
  74  |       await expect(page.locator("h1")).toBeVisible();
  75  |     }
  76  |     await expect(page).toHaveURL(/\/contact$/);
  77  |   });
  78  |   test("mobile menu opens, links work, Escape closes", async ({ page }) => {
  79  |     await page.setViewportSize({ width: 375, height: 700 });
  80  |     await page.goto("/");
  81  |     const btn = page.getByRole("button", { name: "Open menu" });
  82  |     await btn.click();
  83  |     await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  84  |     await page.keyboard.press("Escape");
  85  |     await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
  86  |     await page.getByRole("button", { name: "Open menu" }).click();
  87  |     await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "About" }).click();
  88  |     await expect(page).toHaveURL(/\/about$/);
  89  |   });
  90  |   test("skip link is first focusable element and targets main", async ({ page }) => {
  91  |     await page.goto("/");
  92  |     await page.keyboard.press("Tab");
  93  |     const skip = page.getByRole("link", { name: "Skip to main content" });
  94  |     await expect(skip).toBeFocused();
  95  |     await skip.press("Enter");
  96  |     await expect(page.locator("main#main")).toBeVisible();
  97  |   });
  98  |   test("every internal link on every page resolves", async ({ page, request }) => {
  99  |     const seen = new Set<string>();
  100 |     for (const p of paths) {
  101 |       await page.goto(p);
  102 |       for (const href of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!))) seen.add(href.split("#")[0] || "/");
  103 |     }
  104 |     for (const h of seen) expect((await request.get(h)).status(), h).toBe(200);
  105 |   });
  106 | });
  107 | 
  108 | test.describe("themes", () => {
  109 |   test("system theme follows prefers-color-scheme", async ({ browser }) => {
  110 |     for (const scheme of ["dark", "light"] as const) {
  111 |       const ctx = await browser.newContext({ colorScheme: scheme });
  112 |       const page = await ctx.newPage();
  113 |       await page.goto("/");
  114 |       await expect(page.locator("html")).toHaveClass(scheme === "dark" ? /dark/ : /^(?!.*dark)/);
  115 |       await ctx.close();
  116 |     }
  117 |   });
  118 |   test("choice persists and applies before first paint on reload", async ({ browser }) => {
  119 |     const ctx = await browser.newContext({ colorScheme: "light" });
  120 |     const page = await ctx.newPage();
  121 |     await page.goto("/");
```