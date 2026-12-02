# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> pages, metadata and structured data >> titles and descriptions are unique
- Location: tests/site.spec.ts:33:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 13
Received: 1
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
> 40  |     expect(titles.size).toBe(paths.length);
      |                         ^ Error: expect(received).toBe(expected) // Object.is equality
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
```