# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> accessibility (automated axe checks; not a substitute for manual testing) >> axe light /media
- Location: tests/site.spec.ts:228:7

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "aria-allowed-attr: .sg-card.\\!p-0.overflow-hidden:nth-child(1) > .aspect-video.border-b.border-\\[var\\(--sg-line\\)\\] > iframe .ytmVideoInfoVideoTitle | iframe[title=\"ICC Biz Live - Episode 17\"] .ytmVideoInfoVideoTitle",
+   "aria-prohibited-attr: .sg-card.\\!p-0.overflow-hidden:nth-child(1) > .aspect-video.border-b.border-\\[var\\(--sg-line\\)\\] > iframe #movie_player | iframe[title=\"ICC Biz Live - Episode 17\"] #movie_player",
+   "button-name: .sg-card.\\!p-0.overflow-hidden:nth-child(1) > .aspect-video.border-b.border-\\[var\\(--sg-line\\)\\] > iframe .ytmVideoInfoChannelAvatar | iframe[title=\"ICC Biz Live - Episode 17\"] .ytmVideoInfoChannelAvatar",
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
                    - button "Hide player controls" [ref=f1e14] [cursor=pointer]
                    - generic [ref=f1e16]:
                      - generic [ref=f1e23]:
                        - generic [ref=f1e24]:
                          - 'link "Webinar - Measuring Emissions: The Caspian Debt Experience" [ref=f1e25] [cursor=pointer]':
                            - /url: https://www.youtube.com/watch?v=_5E9ZO5n-x4
                          - link "Caspian Impact" [ref=f1e26] [cursor=pointer]:
                            - /url: /channel/UC6Yt0YtFvnQK34yaFe8kRNw
                        - generic [ref=f1e28]:
                          - button [ref=f1e29] [cursor=pointer]
                          - generic [ref=f1e31]:
                            - generic: Caspian Impact
                            - generic: 152 subscribers
                      - generic [ref=f1e32]:
                        - button "Copy link" [ref=f1e35] [cursor=pointer]
                        - link "Watch on YouTube" [ref=f1e46] [cursor=pointer]:
                          - /url: https://www.youtube.com/watch?v=_5E9ZO5n-x4
                          - generic [ref=f1e47]: Watch on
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
                    - button "Hide player controls" [ref=f2e14] [cursor=pointer]
                    - generic [ref=f2e16]:
                      - generic [ref=f2e23]:
                        - generic [ref=f2e24]:
                          - link "ICC Biz Live, a knowledge series by Indian Chamber of Commerce, Episode 17" [ref=f2e25] [cursor=pointer]:
                            - /url: https://www.youtube.com/watch?v=BOwNLayYKf0
                          - link "Indian Chamber of Commerce" [ref=f2e26] [cursor=pointer]:
                            - /url: /channel/UC6QAbH0M170prmbp9N9zTrw
                        - generic [ref=f2e28]:
                          - button [ref=f2e29] [cursor=pointer]
                          - generic [ref=f2e31]:
                            - generic: Indian Chamber of Commerce
                            - generic: 3.41K subscribers
                      - generic [ref=f2e32]:
                        - button "Copy link" [ref=f2e35] [cursor=pointer]
                        - link "Watch on YouTube" [ref=f2e46] [cursor=pointer]:
                          - /url: https://www.youtube.com/watch?v=BOwNLayYKf0
                          - generic [ref=f2e47]: Watch on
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
  134 |       const ctx = await browser.newContext({ colorScheme: scheme });
  135 |       const page = await ctx.newPage();
  136 |       const errs: string[] = [];
  137 |       page.on("console", (m) => ["error", "warning"].includes(m.type()) && errs.push(m.text()));
  138 |       await page.goto("/");
  139 |       await page.waitForLoadState("networkidle");
  140 |       expect(errs.filter((e) => /hydrat|did not match/i.test(e))).toEqual([]);
  141 |       await ctx.close();
  142 |     }
  143 |   });
  144 | });
  145 | 
  146 | test.describe("contact form", () => {
  147 |   test("shows accessible validation messages and does not submit", async ({ page }) => {
  148 |     let posted = false;
  149 |     await page.route("**/formsubmit.co/**", (r) => { posted = true; r.fulfill({ status: 200, body: "{}" }); });
  150 |     await page.goto("/contact");
  151 |     await page.getByRole("button", { name: "Send message" }).click();
  152 |     await expect(page.locator("#firstName-err")).toBeVisible();
  153 |     await expect(page.locator("#firstName")).toHaveAttribute("aria-invalid", "true");
  154 |     await page.locator("#firstName").fill("A"); await page.locator("#lastName").fill("B");
  155 |     await page.locator("#email").fill("not-an-email"); await page.locator("#subject").fill("S"); await page.locator("#message").fill("M");
  156 |     await page.getByRole("button", { name: "Send message" }).click();
  157 |     await expect(page.locator("#email-err")).toContainText("valid email");
  158 |     expect(posted).toBe(false);
  159 |   });
  160 |   test("valid submission (network mocked, nothing is sent) shows confirmation and includes honeypot", async ({ page }) => {
  161 |     let body = "";
  162 |     await page.route("**/formsubmit.co/**", (r) => { body = r.request().postData() ?? ""; r.fulfill({ status: 200, contentType: "application/json", body: '{"success":"true"}' }); });
  163 |     await page.goto("/contact");
  164 |     await page.locator("#firstName").fill("Test"); await page.locator("#lastName").fill("User");
  165 |     await page.locator("#email").fill("test@example.com"); await page.locator("#subject").fill("Test"); await page.locator("#message").fill("Test message");
  166 |     await page.getByRole("button", { name: "Send message" }).click();
  167 |     await expect(page.getByRole("status")).toContainText("Thank you");
  168 |     expect(body).toContain("_honey");
  169 |   });
  170 | });
  171 | 
  172 | test.describe("responsive", () => {
  173 |   for (const w of [320, 375, 390, 414, 768, 1024, 1280, 1440, 1920]) {
  174 |     test(`no horizontal scroll at ${w}px`, async ({ page }) => {
  175 |       await page.setViewportSize({ width: w, height: 900 });
  176 |       for (const p of ["/", "/services", "/services/esg-consultancy", "/about", "/global-experience", "/media", "/contact"]) {
  177 |         await page.goto(p);
  178 |         expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${p} at ${w}`).toBe(true);
  179 |       }
  180 |     });
  181 |   }
  182 | });
  183 | 
  184 | test.describe("map and lists", () => {
  185 |   test("Global Experience lists every location as HTML and the map has a text alternative", async ({ page }) => {
  186 |     await page.goto("/global-experience");
  187 |     await expect(page.locator("svg.sg-map")).toHaveAttribute("aria-label", /27 countries/);
  188 |     expect(await page.locator("section li").filter({ hasText: /./ }).count()).toBeGreaterThanOrEqual(27);
  189 |   });
  190 | });
  191 | 
  192 | test.describe("generated files", () => {
  193 |   test("sitemap.xml lists every page and no redirects or 404", async ({ request }) => {
  194 |     const xml = await (await request.get("/sitemap.xml")).text();
  195 |     for (const p of paths) expect(xml).toContain(`<loc>${p === "/" ? "https://sidonaconsulting.co.uk/" : "https://sidonaconsulting.co.uk" + p}</loc>`);
  196 |     expect(xml).not.toContain("404");
  197 |     expect(xml).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  198 |   });
  199 |   test("robots.txt references sitemap, allows search and AI search, blocks training crawlers", async ({ request }) => {
  200 |     const t = await (await request.get("/robots.txt")).text();
  201 |     expect(t).toContain("Sitemap: https://sidonaconsulting.co.uk/sitemap.xml");
  202 |     expect(t).toMatch(/User-agent: OAI-SearchBot\nAllow: \//);
  203 |     expect(t).toMatch(/User-agent: GPTBot\nDisallow: \//);
  204 |     expect(t).toMatch(/User-agent: Google-Extended\nDisallow: \//);
  205 |   });
  206 |   test("llms.txt follows the llmstxt.org shape with absolute URLs", async ({ request }) => {
  207 |     const t = await (await request.get("/llms.txt")).text();
  208 |     expect(t.split("\n")[0]).toBe("# Sidona Green");
  209 |     expect(t).toMatch(/^> .+/m);
  210 |     expect(t).toContain("## Services");
  211 |     for (const m of t.matchAll(/\]\((\S+?)\)/g)) expect(m[1]).toMatch(/^https:\/\//);
  212 |     for (const s of services) expect(t).toContain(`/services/${s.slug}`);
  213 |   });
  214 |   test("llms-full.txt contains the approved content and no secrets", async ({ request }) => {
  215 |     const t = await (await request.get("/llms-full.txt")).text();
  216 |     for (const s of services) expect(t).toContain(s.title);
  217 |     expect(t).toContain("Kongkona Sarma");
  218 |     expect(t).not.toMatch(/api[_-]?key|secret|password/i);
  219 |   });
  220 |   test("old URLs still work", async ({ request }) => {
  221 |     for (const p of ["/", "/about", "/services", "/media", "/contact", "/sitemap.txt"]) expect((await request.get(p)).status(), p).toBe(200);
  222 |   });
  223 | });
  224 | 
  225 | test.describe("accessibility (automated axe checks; not a substitute for manual testing)", () => {
  226 |   for (const scheme of ["light", "dark"] as const) {
  227 |     for (const p of paths) {
  228 |       test(`axe ${scheme} ${p}`, async ({ browser }) => {
  229 |         const ctx = await browser.newContext({ colorScheme: scheme });
  230 |         const page = await ctx.newPage();
  231 |         await page.goto(p);
  232 |         await page.waitForLoadState("networkidle");
  233 |         const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
> 234 |         expect(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
      |                                                                                                                       ^ Error: expect(received).toEqual(expected) // deep equality
  235 |         await ctx.close();
  236 |       });
  237 |     }
  238 |   }
  239 |   test("keyboard: theme toggle and nav are reachable and focus is visible", async ({ page }) => {
  240 |     await page.setViewportSize({ width: 1280, height: 800 });
  241 |     await page.goto("/");
  242 |     for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
  243 |     const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  244 |     expect(outline).not.toBe("none");
  245 |   });
  246 | });
  247 | 
```