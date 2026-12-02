# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> pages, metadata and structured data >> /global-experience: loads, has unique title, description, canonical, JSON-LD
- Location: tests/site.spec.ts:10:5

# Error details

```
Error: Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
Error: Minified React error #423; visit https://reactjs.org/docs/error-decoder.html?invariant=423 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 10

- Array []
+ Array [
+   "Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "Error: Minified React error #423; visit https://reactjs.org/docs/error-decoder.html?invariant=423 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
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
            - generic [ref=e39]: Global Experience
      - paragraph [ref=e40]: Global experience
      - heading "International engagements" [level=1] [ref=e41]
      - paragraph [ref=e42]: Sidona Green has engaged in 27 countries and territories across 5 continents.
    - generic [ref=e44]:
      - img "World map highlighting the 27 countries and territories of engagement. The same list is given by region below." [ref=e45]
      - paragraph [ref=e75]: Countries of engagement are shaded green. Each location is marked with a dot. The full list by region follows.
    - generic [ref=e77]:
      - paragraph [ref=e78]: By region
      - heading "Countries and territories" [level=2] [ref=e79]
      - generic [ref=e80]:
        - region "Europe (1 country)" [ref=e81]:
          - heading "Europe (1 country)" [level=3] [ref=e82]
          - list [ref=e83]:
            - listitem [ref=e84]: United Kingdom
        - region "Asia (10 countries)" [ref=e85]:
          - heading "Asia (10 countries)" [level=3] [ref=e86]
          - list [ref=e87]:
            - listitem [ref=e88]: India
            - listitem [ref=e89]: Nepal
            - listitem [ref=e90]: Bhutan
            - listitem [ref=e91]: Sri Lanka
            - listitem [ref=e92]: Myanmar
            - listitem [ref=e93]: Afghanistan
            - listitem [ref=e94]: Armenia
            - listitem [ref=e95]: Bangladesh
            - listitem [ref=e96]: Qatar
            - listitem [ref=e97]: Turkmenistan
        - region "Africa (11 countries)" [ref=e98]:
          - heading "Africa (11 countries)" [level=3] [ref=e99]
          - list [ref=e100]:
            - listitem [ref=e101]: Mali
            - listitem [ref=e102]: Nigeria
            - listitem [ref=e103]: Uganda
            - listitem [ref=e104]: Ethiopia
            - listitem [ref=e105]: Kenya
            - listitem [ref=e106]: Tanzania
            - listitem [ref=e107]: Morocco
            - listitem [ref=e108]: Saint Helena, Ascension and Tristan da Cunha
            - listitem [ref=e109]: Benin
            - listitem [ref=e110]: Ghana
            - listitem [ref=e111]: South Africa
        - region "North America (4 countries)" [ref=e112]:
          - heading "North America (4 countries)" [level=3] [ref=e113]
          - list [ref=e114]:
            - listitem [ref=e115]: Barbados
            - listitem [ref=e116]: Trinidad and Tobago
            - listitem [ref=e117]: United States
            - listitem [ref=e118]: Saint Lucia
        - region "South America (1 country)" [ref=e119]:
          - heading "South America (1 country)" [level=3] [ref=e120]
          - list [ref=e121]:
            - listitem [ref=e122]: Guyana
  - contentinfo [ref=e123]:
    - generic [ref=e124]:
      - generic [ref=e125]:
        - img "Sidona Green Consulting" [ref=e126]
        - paragraph [ref=e127]: We are a niche consulting advisory company providing advisory services to help your company to be sustainable.
        - generic [ref=e128]:
          - link "LinkedIn" [ref=e129] [cursor=pointer]:
            - /url: https://uk.linkedin.com/in/kongkonasarma
          - link "WhatsApp" [ref=e134] [cursor=pointer]:
            - /url: https://wa.me/447736497010
      - generic [ref=e137]:
        - heading "Quick links" [level=3] [ref=e138]
        - list [ref=e139]:
          - listitem [ref=e140]:
            - link "Home" [ref=e141] [cursor=pointer]:
              - /url: /
          - listitem [ref=e142]:
            - link "Services" [ref=e143] [cursor=pointer]:
              - /url: /services
          - listitem [ref=e144]:
            - link "About" [ref=e145] [cursor=pointer]:
              - /url: /about
          - listitem [ref=e146]:
            - link "Global Experience" [ref=e147] [cursor=pointer]:
              - /url: /global-experience
          - listitem [ref=e148]:
            - link "Media" [ref=e149] [cursor=pointer]:
              - /url: /media
          - listitem [ref=e150]:
            - link "Contact" [ref=e151] [cursor=pointer]:
              - /url: /contact
          - listitem [ref=e152]:
            - link "Privacy" [ref=e153] [cursor=pointer]:
              - /url: /privacy
          - listitem [ref=e154]:
            - link "Sitemap" [ref=e155] [cursor=pointer]:
              - /url: /sitemap
      - generic [ref=e156]:
        - heading "Contact" [level=3] [ref=e157]
        - list [ref=e158]:
          - listitem [ref=e159]: 20-22 Wenlock Road, N1 7GU, London, UK
          - listitem [ref=e163]:
            - link "kongkona@sidonaconsulting.co.uk" [ref=e167] [cursor=pointer]:
              - /url: mailto:kongkona@sidonaconsulting.co.uk
          - listitem [ref=e168]:
            - link "+44 7736 497010" [ref=e171] [cursor=pointer]:
              - /url: tel:+447736497010
    - generic [ref=e173]:
      - paragraph [ref=e174]:
        - text: © Sidona Green 2026 | All Rights Reserved | Company number
        - link "14679269" [ref=e175] [cursor=pointer]:
          - /url: https://find-and-update.company-information.service.gov.uk/company/14679269
      - paragraph [ref=e176]:
        - text: Website designed by
        - link "A2JS Technologies" [ref=e177] [cursor=pointer]:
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
  21  |       expect(desc!.length).toBeLessThanOrEqual(200);
  22  |       const canon = await page.locator('link[rel="canonical"]').getAttribute("href");
  23  |       expect(canon).toBe(p.path === "/" ? "https://sidonaconsulting.co.uk/" : `https://sidonaconsulting.co.uk${p.path}`);
  24  |       expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toMatch(/^https:\/\/sidonaconsulting\.co\.uk\//);
  25  |       const ld = JSON.parse((await page.locator("script#ld-json").textContent())!);
  26  |       const types = ld["@graph"].flatMap((n: { "@type": string | string[] }) => [n["@type"]].flat());
  27  |       for (const t of ["Organization", "ProfessionalService", "Person", "WebSite", "WebPage"]) expect(types).toContain(t);
  28  |       if (p.path !== "/") expect(types).toContain("BreadcrumbList");
  29  |       if (p.path.startsWith("/services/")) expect(types).toContain("Service");
> 30  |       expect(errors, errors.join("\n")).toEqual([]);
      |                                         ^ Error: Error: Minified React error #418; visit https://reactjs.org/docs/error-decoder.html?invariant=418 for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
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
  122 |     await page.getByRole("button", { name: "Dark theme" }).click();
  123 |     await expect(page.locator("html")).toHaveClass(/dark/);
  124 |     expect(await page.evaluate(() => localStorage.getItem("sg-theme"))).toBe("dark");
  125 |     await page.reload();
  126 |     await expect(page.getByRole("button", { name: "Dark theme" })).toHaveAttribute("aria-pressed", "true");
  127 |     await expect(page.locator("html")).toHaveClass(/dark/);
  128 |     await page.getByRole("button", { name: "Light theme" }).click();
  129 |     await expect(page.locator("html")).not.toHaveClass(/dark/);
  130 |     await ctx.close();
```