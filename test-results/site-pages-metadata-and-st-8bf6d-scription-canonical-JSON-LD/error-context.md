# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> pages, metadata and structured data >> /media: loads, has unique title, description, canonical, JSON-LD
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
Failed to load resource: net::ERR_CONNECTION_REFUSED

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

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
+   "Failed to load resource: net::ERR_CONNECTION_REFUSED",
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
            - generic [ref=e39]: Media
      - paragraph [ref=e40]: Media
      - heading "Insights, research and media coverage" [level=1] [ref=e41]
      - paragraph [ref=e42]: Discover my latest insights, research, and media coverage on sustainable finance and ESG practices.
    - generic [ref=e44]:
      - heading "Videos" [level=2] [ref=e45]
      - generic [ref=e46]:
        - generic [ref=e47]:
          - iframe [ref=e49]:
            - generic [ref=f1e1]:
              - generic "YouTube Video Player" [ref=f1e3]
              - generic [ref=f1e5]:
                - generic:
                  - generic:
                    - generic [ref=f1e6] [cursor=pointer]
                    - button "Play video" [ref=f1e10] [cursor=pointer]
                    - button "Hide player controls" [ref=f1e12] [cursor=pointer]
                    - generic [ref=f1e14]:
                      - generic [ref=f1e21]:
                        - generic [ref=f1e22]:
                          - 'link "Webinar - Measuring Emissions: The Caspian Debt Experience" [ref=f1e23] [cursor=pointer]':
                            - /url: https://www.youtube.com/watch?v=_5E9ZO5n-x4
                          - link "Caspian Impact" [ref=f1e24] [cursor=pointer]:
                            - /url: /channel/UC6Yt0YtFvnQK34yaFe8kRNw
                        - generic [ref=f1e26]:
                          - button [ref=f1e27] [cursor=pointer]
                          - generic [ref=f1e29]:
                            - generic: Caspian Impact
                            - generic: 152 subscribers
                      - generic [ref=f1e30]:
                        - button "Copy link" [ref=f1e33] [cursor=pointer]
                        - link "Watch on YouTube" [ref=f1e44] [cursor=pointer]:
                          - /url: https://www.youtube.com/watch?v=_5E9ZO5n-x4
                          - generic [ref=f1e45]: Watch on
          - generic [ref=e50]:
            - 'heading "Webinar - Measuring Emissions: The Caspian Debt Experience" [level=3] [ref=e51]'
            - paragraph [ref=e52]: In this insightful webinar, we explore the critical aspects of assessing financed emissions
            - link "Watch on YouTube (opens in a new tab)" [ref=e53] [cursor=pointer]:
              - /url: https://www.youtube.com/watch?v=_5E9ZO5n-x4
              - text: Watch on YouTube
              - generic [ref=e54]: (opens in a new tab)
        - generic [ref=e59]:
          - iframe [ref=e61]:
            - generic [ref=f2e1]:
              - generic "YouTube Video Player" [ref=f2e3]
              - generic [ref=f2e5]:
                - generic:
                  - generic:
                    - generic [ref=f2e6] [cursor=pointer]
                    - button "Play video" [ref=f2e10] [cursor=pointer]
                    - button "Hide player controls" [ref=f2e12] [cursor=pointer]
                    - generic [ref=f2e14]:
                      - generic [ref=f2e21]:
                        - generic [ref=f2e22]:
                          - link "ICC Biz Live, a knowledge series by Indian Chamber of Commerce, Episode 17" [ref=f2e23] [cursor=pointer]:
                            - /url: https://www.youtube.com/watch?v=BOwNLayYKf0
                          - link "Indian Chamber of Commerce" [ref=f2e24] [cursor=pointer]:
                            - /url: /channel/UC6QAbH0M170prmbp9N9zTrw
                        - generic [ref=f2e26]:
                          - button [ref=f2e27] [cursor=pointer]
                          - generic [ref=f2e29]:
                            - generic: Indian Chamber of Commerce
                            - generic: 3.41K subscribers
                      - generic [ref=f2e30]:
                        - button "Copy link" [ref=f2e33] [cursor=pointer]
                        - link "Watch on YouTube" [ref=f2e44] [cursor=pointer]:
                          - /url: https://www.youtube.com/watch?v=BOwNLayYKf0
                          - generic [ref=f2e45]: Watch on
          - generic [ref=e62]:
            - heading "ICC Biz Live - Episode 17" [level=3] [ref=e63]
            - paragraph [ref=e64]: ICC Biz Live, a knowledge series by Indian Chamber of Commerce, Episode 17
            - link "Watch on YouTube (opens in a new tab)" [ref=e65] [cursor=pointer]:
              - /url: https://www.youtube.com/watch?v=BOwNLayYKf0
              - text: Watch on YouTube
              - generic [ref=e66]: (opens in a new tab)
    - generic [ref=e72]:
      - heading "Press coverage" [level=2] [ref=e73]
      - generic [ref=e74]:
        - article [ref=e75]:
          - generic [ref=e77]:
            - paragraph [ref=e78]: October 2025
            - 'heading "Mobilizing Together: Sustainable Finance Conference 2025" [level=3] [ref=e79]'
            - paragraph [ref=e80]: Sri Lanka Sustainable Banking Initiative LinkedIn post
            - 'link "Read article : Mobilizing Together: Sustainable Finance Conference 2025 (opens in a new tab)" [ref=e81] [cursor=pointer]':
              - /url: https://www.linkedin.com/posts/sri-lanka-sustainable-banking-initiative_sustainablefinance-sustainablefinance-sdgs-activity-7386033037249056768-_InQ/
              - text: Read article
              - generic [ref=e82]: ": Mobilizing Together: Sustainable Finance Conference 2025 (opens in a new tab)"
        - article [ref=e87]:
          - generic [ref=e89]:
            - paragraph [ref=e90]: June 2025
            - heading "ICC Biz Live - Indian Chamber of Commerce Live Show" [level=3] [ref=e91]
            - paragraph [ref=e92]: Indian Chamber of Commerce BizLive show coverage
            - 'link "Read article : ICC Biz Live - Indian Chamber of Commerce Live Show (opens in a new tab)" [ref=e93] [cursor=pointer]':
              - /url: https://www.linkedin.com/posts/indianchamber_iccbizlive-indianchamberofcommerce-liveshow-activity-7335993503350431744-qVPp/
              - text: Read article
              - generic [ref=e94]: ": ICC Biz Live - Indian Chamber of Commerce Live Show (opens in a new tab)"
        - article [ref=e99]:
          - generic [ref=e101]:
            - paragraph [ref=e102]: May 2025
            - heading "ESG Standards and Their Importance for Turkmen Business" [level=3] [ref=e103]
            - paragraph [ref=e104]: British expert presentation on ESG standards in Turkmenistan
            - 'link "Read article : ESG Standards and Their Importance for Turkmen Business (opens in a new tab)" [ref=e105] [cursor=pointer]':
              - /url: https://orient.tm/en/post/84749/itse-british-expert-presented-esg-standards-and-their-importance-turkmen-business
              - text: Read article
              - generic [ref=e106]: ": ESG Standards and Their Importance for Turkmen Business (opens in a new tab)"
        - article [ref=e111]:
          - generic [ref=e113]:
            - paragraph [ref=e114]: April 2025
            - 'heading "Practical Results: QACIS 2025 Agreements Implementation, International Standards Were Signed" [level=3] [ref=e115]'
            - paragraph [ref=e116]: Coverage of QACIS 2025 agreements and the signing of international standards
            - 'link "Read article : Practical Results: QACIS 2025 Agreements Implementation, International Standards Were Signed (opens in a new tab)" [ref=e117] [cursor=pointer]':
              - /url: https://orient.tm/en/post/84751/practical-results-qacis-2025-agreements-implementation-international-standards-were-signed
              - text: Read article
              - generic [ref=e118]: ": Practical Results: QACIS 2025 Agreements Implementation, International Standards Were Signed (opens in a new tab)"
        - article [ref=e123]:
          - generic [ref=e125]:
            - paragraph [ref=e126]: February 2025
            - heading "SIBM Bangalore LinkedIn Post" [level=3] [ref=e127]
            - paragraph [ref=e128]: SIBM Bangalore professional engagement
            - 'link "Read article : SIBM Bangalore LinkedIn Post (opens in a new tab)" [ref=e129] [cursor=pointer]':
              - /url: https://www.linkedin.com/posts/sibm-bangalore_lifeatsibmb-sibmbengaluru-mbalife-activity-7298650165920378880-7gJS/
              - text: Read article
              - generic [ref=e130]: ": SIBM Bangalore LinkedIn Post (opens in a new tab)"
        - article [ref=e135]:
          - generic [ref=e137]:
            - paragraph [ref=e138]: January 2025
            - heading "Workshop on Sustainability and Climate-related Financial Disclosures" [level=3] [ref=e139]
            - paragraph [ref=e140]: Financial Express coverage of sustainability workshop
            - 'link "Read article : Workshop on Sustainability and Climate-related Financial Disclosures (opens in a new tab)" [ref=e141] [cursor=pointer]':
              - /url: https://today.thefinancialexpress.com.bd/trade-market/workshop-on-sustainability-and-climate-related-financial-disclosures-1737217229
              - text: Read article
              - generic [ref=e142]: ": Workshop on Sustainability and Climate-related Financial Disclosures (opens in a new tab)"
        - article [ref=e147]:
          - generic [ref=e149]:
            - paragraph [ref=e150]: November 2021
            - 'heading "Opinion: Promoting gender and climate-smart investment" [level=3] [ref=e151]'
            - paragraph [ref=e152]: Exploring gender-smart investment approaches in climate finance
            - 'link "Read article : Opinion: Promoting gender and climate-smart investment (opens in a new tab)" [ref=e153] [cursor=pointer]':
              - /url: https://www.devex.com/news/sponsored/opinion-promoting-gender-and-climate-smart-investment-102072
              - text: Read article
              - generic [ref=e154]: ": Opinion: Promoting gender and climate-smart investment (opens in a new tab)"
        - article [ref=e159]:
          - generic [ref=e161]:
            - paragraph [ref=e162]: March 2019
            - heading "Investment Climate Review - St Helena" [level=3] [ref=e163]
            - paragraph [ref=e164]: Government research on investment climate in St Helena
            - 'link "Read article : Investment Climate Review - St Helena (opens in a new tab)" [ref=e165] [cursor=pointer]':
              - /url: https://www.gov.uk/research-for-development-outputs/investment-climate-review-st-helena
              - text: Read article
              - generic [ref=e166]: ": Investment Climate Review - St Helena (opens in a new tab)"
        - article [ref=e171]:
          - generic [ref=e173]:
            - paragraph [ref=e174]: August 2013
            - heading "Pack a punch" [level=3] [ref=e175]
            - paragraph [ref=e176]: Opinion piece on making impactful changes
            - 'link "Read article : Pack a punch (opens in a new tab)" [ref=e177] [cursor=pointer]':
              - /url: https://bangaloremirror.indiatimes.com/opinion/you/pack-a-punch/articleshow/21747987.cms
              - text: Read article
              - generic [ref=e178]: ": Pack a punch (opens in a new tab)"
        - article [ref=e183]:
          - generic [ref=e185]:
            - paragraph [ref=e186]: November 2010
            - heading "Sounds a bit off track" [level=3] [ref=e187]
            - paragraph [ref=e188]: Opinion piece on transportation and urban planning
            - 'link "Read article : Sounds a bit off track (opens in a new tab)" [ref=e189] [cursor=pointer]':
              - /url: https://bangaloremirror.indiatimes.com/opinion/sunday-read/sounds-a-bit-off-track/articleshow/21750795.cms
              - text: Read article
              - generic [ref=e190]: ": Sounds a bit off track (opens in a new tab)"
        - article [ref=e195]:
          - generic [ref=e197]:
            - paragraph [ref=e198]: December 2009
            - heading "Hidden from plain sight" [level=3] [ref=e199]
            - paragraph [ref=e200]: Travel article exploring hidden destinations
            - 'link "Read article : Hidden from plain sight (opens in a new tab)" [ref=e201] [cursor=pointer]':
              - /url: https://www.hindustantimes.com/travel/hidden-from-plain-sight/story-I96Wc6eSBC6vF32PmFUSIP.html
              - text: Read article
              - generic [ref=e202]: ": Hidden from plain sight (opens in a new tab)"
  - contentinfo [ref=e207]:
    - generic [ref=e208]:
      - generic [ref=e209]:
        - img "Sidona Green Consulting" [ref=e210]
        - paragraph [ref=e211]: We are a niche consulting advisory company providing advisory services to help your company to be sustainable.
        - generic [ref=e212]:
          - link "LinkedIn" [ref=e213] [cursor=pointer]:
            - /url: https://uk.linkedin.com/in/kongkonasarma
          - link "WhatsApp" [ref=e218] [cursor=pointer]:
            - /url: https://wa.me/447736497010
      - generic [ref=e221]:
        - heading "Quick links" [level=3] [ref=e222]
        - list [ref=e223]:
          - listitem [ref=e224]:
            - link "Home" [ref=e225] [cursor=pointer]:
              - /url: /
          - listitem [ref=e226]:
            - link "Services" [ref=e227] [cursor=pointer]:
              - /url: /services
          - listitem [ref=e228]:
            - link "About" [ref=e229] [cursor=pointer]:
              - /url: /about
          - listitem [ref=e230]:
            - link "Global Experience" [ref=e231] [cursor=pointer]:
              - /url: /global-experience
          - listitem [ref=e232]:
            - link "Media" [ref=e233] [cursor=pointer]:
              - /url: /media
          - listitem [ref=e234]:
            - link "Contact" [ref=e235] [cursor=pointer]:
              - /url: /contact
          - listitem [ref=e236]:
            - link "Privacy" [ref=e237] [cursor=pointer]:
              - /url: /privacy
          - listitem [ref=e238]:
            - link "Sitemap" [ref=e239] [cursor=pointer]:
              - /url: /sitemap
      - generic [ref=e240]:
        - heading "Contact" [level=3] [ref=e241]
        - list [ref=e242]:
          - listitem [ref=e243]: 20-22 Wenlock Road, N1 7GU, London, UK
          - listitem [ref=e247]:
            - link "kongkona@sidonaconsulting.co.uk" [ref=e251] [cursor=pointer]:
              - /url: mailto:kongkona@sidonaconsulting.co.uk
          - listitem [ref=e252]:
            - link "+44 7736 497010" [ref=e255] [cursor=pointer]:
              - /url: tel:+447736497010
    - generic [ref=e257]:
      - paragraph [ref=e258]:
        - text: © Sidona Green 2026 | All Rights Reserved | Company number
        - link "14679269" [ref=e259] [cursor=pointer]:
          - /url: https://find-and-update.company-information.service.gov.uk/company/14679269
      - paragraph [ref=e260]:
        - text: Website designed by
        - link "A2JS Technologies" [ref=e261] [cursor=pointer]:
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