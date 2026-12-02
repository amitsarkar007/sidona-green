# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> works without JavaScript >> /services/esg-consultancy content is present
- Location: tests/site.spec.ts:60:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "GRI, SASB, TCFD"
Received string:    "Skip to main content
Home
Services
About
Global Experience
Media
Get in touch·
ESG AND CLIMATE FINANCE CONSULTANCY·
Building a more sustainable financial future.·
We help financial institutions and corporations integrate ESG and climate considerations into core strategy: ESG consultancy, climate and ESG training, impact measurement, and proposal development.·
Get in touch
Explore our services
20+
years of founder experience in financial services and strategy consulting
27
countries and territories of engagement across five continents
5
major donors and DFIs named in our proposal experience: FCDO, SDC, BII, FMO, World Bank·
WHAT WE DO·
Services
01
ESG Consultancy·
ESG strategy development and implementation, tailored to your industry and goals.·
Read more
about ESG Consultancy
02
Climate and ESG Trainings·
Expert-led, hands-on workshops that embed sustainability thinking across your organisation.·
Read more
about Climate and ESG Trainings
03
Impact Measurement·
Measuring and reporting the real-world environmental and social outcomes of your work.·
Read more
about Impact Measurement
04
Proposal Development & Pipeline Strategy·
End-to-end proposal development for major donors and development finance institutions.·
Read more
about Proposal Development & Pipeline Strategy
05
Responsible Tourism·
Sustainable, ethical, community-led tourism programmes.·
Read more
about Responsible Tourism·
WHO WE WORK WITH·
Partners for the move to sustainable finance·
We support banks, impact investors, microfinance institutions (MFIs) and non-banking financial companies (NBFCs) in their Net-Zero transitions including climate risk assessments, and the measurement of financial emissions and developing strategies to build their green portfolios.·
About Sidona Green
Banks
Impact investors
Microfinance institutions
Non-banking financial companies
Corporations·
FOUNDER·
Kongkona Sarma·
Sidona Green was founded by Kongkona Sarma, a seasoned expert with over 20 years of experience in the financial services industry and strategy consulting. It brings a global perspective grounded in practical, on-the-ground implementation.·
With extensive experience in sustainable finance and impact measurement, Kongkona has worked with a diverse range of financial institutions including impact investors, MFIs, sovereign wealth funds, and asset management firms to integrate ESG considerations into their core strategies and investment decisions. Her expertise encompasses ESG reporting standards, climate taxonomies, and impact management frameworks, helping organizations navigate their sustainability journeys with practical, actionable insights.·
Read the full About page·
WHERE WE HAVE WORKED·
27 countries and territories, five continents
See the full list by region·
IN THE MEDIA·
Recent coverage
OCTOBER 2025
Mobilizing Together: Sustainable Finance Conference 2025
Read
Mobilizing Together: Sustainable Finance Conference 2025 (opens in a new tab)
JUNE 2025
ICC Biz Live - Indian Chamber of Commerce Live Show
Read
ICC Biz Live - Indian Chamber of Commerce Live Show (opens in a new tab)
MAY 2025
ESG Standards and Their Importance for Turkmen Business
Read
ESG Standards and Their Importance for Turkmen Business (opens in a new tab)
All videos and press coverage
Let's work together towards a more sustainable financial future.·
Tell us about your ESG and climate goals and we will come back to you.·
Get in touch·
We are a niche consulting advisory company providing advisory services to help your company to be sustainable.·
QUICK LINKS
Home
Services
About
Global Experience
Media
Contact
Privacy
Sitemap
CONTACT
20-22 Wenlock Road, N1 7GU, London, UK
kongkona@sidonaconsulting.co.uk
+44 7736 497010·
© Sidona Green 2026 | All Rights Reserved | Company number 14679269·
Website designed by A2JS Technologies"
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
      - generic [ref=e33]:
        - paragraph [ref=e34]: ESG and climate finance consultancy
        - heading "Building a more sustainable financial future." [level=1] [ref=e35]
        - paragraph [ref=e36]: "We help financial institutions and corporations integrate ESG and climate considerations into core strategy: ESG consultancy, climate and ESG training, impact measurement, and proposal development."
        - generic [ref=e37]:
          - link "Get in touch" [ref=e38] [cursor=pointer]:
            - /url: /contact
          - link "Explore our services" [ref=e41] [cursor=pointer]:
            - /url: /services
      - img "Sunlight through the branches of a very large tree" [ref=e43]
    - region "Experience in numbers" [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e46]:
          - term [ref=e47]: 20+
          - definition [ref=e48]: years of founder experience in financial services and strategy consulting
        - generic [ref=e49]:
          - term [ref=e50]: "27"
          - definition [ref=e51]: countries and territories of engagement across five continents
        - generic [ref=e52]:
          - term [ref=e53]: "5"
          - definition [ref=e54]: "major donors and DFIs named in our proposal experience: FCDO, SDC, BII, FMO, World Bank"
    - generic [ref=e56]:
      - paragraph [ref=e57]: What we do
      - heading "Services" [level=2] [ref=e58]
      - list [ref=e59]:
        - listitem [ref=e60]:
          - generic [aria-hidden] [ref=e61]: "01"
          - heading "ESG Consultancy" [level=3] [ref=e62]
          - paragraph [ref=e63]: ESG strategy development and implementation, tailored to your industry and goals.
          - link "Read more about ESG Consultancy" [ref=e64] [cursor=pointer]:
            - /url: /services/esg-consultancy
            - text: Read more
            - generic [ref=e65]: about ESG Consultancy
        - listitem [ref=e68]:
          - generic [aria-hidden] [ref=e69]: "02"
          - heading "Climate and ESG Trainings" [level=3] [ref=e70]
          - paragraph [ref=e71]: Expert-led, hands-on workshops that embed sustainability thinking across your organisation.
          - link "Read more about Climate and ESG Trainings" [ref=e72] [cursor=pointer]:
            - /url: /services/climate-and-esg-trainings
            - text: Read more
            - generic [ref=e73]: about Climate and ESG Trainings
        - listitem [ref=e76]:
          - generic [aria-hidden] [ref=e77]: "03"
          - heading "Impact Measurement" [level=3] [ref=e78]
          - paragraph [ref=e79]: Measuring and reporting the real-world environmental and social outcomes of your work.
          - link "Read more about Impact Measurement" [ref=e80] [cursor=pointer]:
            - /url: /services/impact-measurement
            - text: Read more
            - generic [ref=e81]: about Impact Measurement
        - listitem [ref=e84]:
          - generic [aria-hidden] [ref=e85]: "04"
          - heading "Proposal Development & Pipeline Strategy" [level=3] [ref=e86]
          - paragraph [ref=e87]: End-to-end proposal development for major donors and development finance institutions.
          - link "Read more about Proposal Development & Pipeline Strategy" [ref=e88] [cursor=pointer]:
            - /url: /services/proposal-development
            - text: Read more
            - generic [ref=e89]: about Proposal Development & Pipeline Strategy
        - listitem [ref=e92]:
          - generic [aria-hidden] [ref=e93]: "05"
          - heading "Responsible Tourism" [level=3] [ref=e94]
          - paragraph [ref=e95]: Sustainable, ethical, community-led tourism programmes.
          - link "Read more about Responsible Tourism" [ref=e96] [cursor=pointer]:
            - /url: /services/responsible-tourism
            - text: Read more
            - generic [ref=e97]: about Responsible Tourism
    - generic [ref=e101]:
      - generic [ref=e102]:
        - paragraph [ref=e103]: Who we work with
        - heading "Partners for the move to sustainable finance" [level=2] [ref=e104]
        - paragraph [ref=e105]: We support banks, impact investors, microfinance institutions (MFIs) and non-banking financial companies (NBFCs) in their Net-Zero transitions including climate risk assessments, and the measurement of financial emissions and developing strategies to build their green portfolios.
        - link "About Sidona Green" [ref=e106] [cursor=pointer]:
          - /url: /about
      - list "Clients we work with" [ref=e109]:
        - listitem [ref=e110]: Banks
        - listitem [ref=e111]: Impact investors
        - listitem [ref=e112]: Microfinance institutions
        - listitem [ref=e113]: Non-banking financial companies
        - listitem [ref=e114]: Corporations
    - generic [ref=e116]:
      - img "Kongkona Sarma, founder of Sidona Green" [ref=e118]
      - generic [ref=e119]:
        - paragraph [ref=e120]: Founder
        - heading "Kongkona Sarma" [level=2] [ref=e121]
        - generic [ref=e122]:
          - paragraph [ref=e123]: Sidona Green was founded by Kongkona Sarma, a seasoned expert with over 20 years of experience in the financial services industry and strategy consulting. It brings a global perspective grounded in practical, on-the-ground implementation.
          - paragraph [ref=e124]: With extensive experience in sustainable finance and impact measurement, Kongkona has worked with a diverse range of financial institutions including impact investors, MFIs, sovereign wealth funds, and asset management firms to integrate ESG considerations into their core strategies and investment decisions. Her expertise encompasses ESG reporting standards, climate taxonomies, and impact management frameworks, helping organizations navigate their sustainability journeys with practical, actionable insights.
        - link "Read the full About page" [ref=e125] [cursor=pointer]:
          - /url: /about
    - generic [ref=e129]:
      - paragraph [ref=e130]: Where we have worked
      - heading "27 countries and territories, five continents" [level=2] [ref=e131]
      - img "World map highlighting the 27 countries and territories of engagement. The same list is given by region below." [ref=e132]
      - link "See the full list by region" [ref=e162] [cursor=pointer]:
        - /url: /global-experience
    - generic [ref=e166]:
      - paragraph [ref=e167]: In the media
      - heading "Recent coverage" [level=2] [ref=e168]
      - list [ref=e169]:
        - listitem [ref=e170]:
          - generic [ref=e171]: October 2025
          - generic [ref=e172]: "Mobilizing Together: Sustainable Finance Conference 2025"
          - 'link "Read Mobilizing Together: Sustainable Finance Conference 2025 (opens in a new tab)" [ref=e173] [cursor=pointer]':
            - /url: https://www.linkedin.com/posts/sri-lanka-sustainable-banking-initiative_sustainablefinance-sustainablefinance-sdgs-activity-7386033037249056768-_InQ/
            - text: Read
            - generic [ref=e174]: "Mobilizing Together: Sustainable Finance Conference 2025 (opens in a new tab)"
        - listitem [ref=e179]:
          - generic [ref=e180]: June 2025
          - generic [ref=e181]: ICC Biz Live - Indian Chamber of Commerce Live Show
          - link "Read ICC Biz Live - Indian Chamber of Commerce Live Show (opens in a new tab)" [ref=e182] [cursor=pointer]:
            - /url: https://www.linkedin.com/posts/indianchamber_iccbizlive-indianchamberofcommerce-liveshow-activity-7335993503350431744-qVPp/
            - text: Read
            - generic [ref=e183]: ICC Biz Live - Indian Chamber of Commerce Live Show (opens in a new tab)
        - listitem [ref=e188]:
          - generic [ref=e189]: May 2025
          - generic [ref=e190]: ESG Standards and Their Importance for Turkmen Business
          - link "Read ESG Standards and Their Importance for Turkmen Business (opens in a new tab)" [ref=e191] [cursor=pointer]:
            - /url: https://orient.tm/en/post/84749/itse-british-expert-presented-esg-standards-and-their-importance-turkmen-business
            - text: Read
            - generic [ref=e192]: ESG Standards and Their Importance for Turkmen Business (opens in a new tab)
      - link "All videos and press coverage" [ref=e197] [cursor=pointer]:
        - /url: /media
    - generic [ref=e202]:
      - heading "Let's work together towards a more sustainable financial future." [level=2] [ref=e203]
      - paragraph [ref=e204]: Tell us about your ESG and climate goals and we will come back to you.
      - link "Get in touch" [ref=e205] [cursor=pointer]:
        - /url: /contact
  - contentinfo [ref=e208]:
    - generic [ref=e209]:
      - generic [ref=e210]:
        - img "Sidona Green Consulting" [ref=e211]
        - paragraph [ref=e212]: We are a niche consulting advisory company providing advisory services to help your company to be sustainable.
        - generic [ref=e213]:
          - link "LinkedIn" [ref=e214] [cursor=pointer]:
            - /url: https://uk.linkedin.com/in/kongkonasarma
          - link "WhatsApp" [ref=e219] [cursor=pointer]:
            - /url: https://wa.me/447736497010
      - generic [ref=e222]:
        - heading "Quick links" [level=3] [ref=e223]
        - list [ref=e224]:
          - listitem [ref=e225]:
            - link "Home" [ref=e226] [cursor=pointer]:
              - /url: /
          - listitem [ref=e227]:
            - link "Services" [ref=e228] [cursor=pointer]:
              - /url: /services
          - listitem [ref=e229]:
            - link "About" [ref=e230] [cursor=pointer]:
              - /url: /about
          - listitem [ref=e231]:
            - link "Global Experience" [ref=e232] [cursor=pointer]:
              - /url: /global-experience
          - listitem [ref=e233]:
            - link "Media" [ref=e234] [cursor=pointer]:
              - /url: /media
          - listitem [ref=e235]:
            - link "Contact" [ref=e236] [cursor=pointer]:
              - /url: /contact
          - listitem [ref=e237]:
            - link "Privacy" [ref=e238] [cursor=pointer]:
              - /url: /privacy
          - listitem [ref=e239]:
            - link "Sitemap" [ref=e240] [cursor=pointer]:
              - /url: /sitemap
      - generic [ref=e241]:
        - heading "Contact" [level=3] [ref=e242]
        - list [ref=e243]:
          - listitem [ref=e244]: 20-22 Wenlock Road, N1 7GU, London, UK
          - listitem [ref=e248]:
            - link "kongkona@sidonaconsulting.co.uk" [ref=e252] [cursor=pointer]:
              - /url: mailto:kongkona@sidonaconsulting.co.uk
          - listitem [ref=e253]:
            - link "+44 7736 497010" [ref=e256] [cursor=pointer]:
              - /url: tel:+447736497010
    - generic [ref=e258]:
      - paragraph [ref=e259]:
        - text: © Sidona Green 2026 | All Rights Reserved | Company number
        - link "14679269" [ref=e260] [cursor=pointer]:
          - /url: https://find-and-update.company-information.service.gov.uk/company/14679269
      - paragraph [ref=e261]:
        - text: Website designed by
        - link "A2JS Technologies" [ref=e262] [cursor=pointer]:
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
> 63  |       for (const t of texts) expect(body).toContain(t);
      |                                           ^ Error: expect(received).toContain(expected) // indexOf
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
  131 |   });
  132 |   test("no hydration errors in either theme", async ({ browser }) => {
  133 |     for (const scheme of ["dark", "light"] as const) {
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
```