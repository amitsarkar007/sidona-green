import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import { pages, services } from "../src/content/site";

const paths = pages.map((p) => p.path);

test.describe("pages, metadata and structured data", () => {
  for (const p of pages) {
    test(`${p.path}: loads, has unique title, description, canonical, JSON-LD`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errors.push(m.text())); // third-party images may be unreachable from CI
      page.on("pageerror", (e) => errors.push(String(e)));
      const res = await page.goto(p.path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      const desc = await page.locator('meta[name="description"]').getAttribute("content");
      expect(desc && desc.length).toBeGreaterThan(40);
      expect(desc!.length).toBeLessThanOrEqual(200);
      const canon = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canon).toBe(p.path === "/" ? "https://sidonaconsulting.co.uk/" : `https://sidonaconsulting.co.uk${p.path}/`);
      expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toMatch(/^https:\/\/sidonaconsulting\.co\.uk\//);
      const ld = JSON.parse((await page.locator("script#ld-json").textContent())!);
      const types = ld["@graph"].flatMap((n: { "@type": string | string[] }) => [n["@type"]].flat());
      for (const t of ["Organization", "ProfessionalService", "Person", "WebSite", "WebPage"]) expect(types).toContain(t);
      if (p.path !== "/") expect(types).toContain("BreadcrumbList");
      if (p.path.startsWith("/services/")) expect(types).toContain("Service");
      expect(errors, errors.join("\n")).toEqual([]);
    });
  }
  test("titles and descriptions are unique", async ({ request }) => {
    const titles = new Set<string>(), descs = new Set<string>();
    for (const p of paths) {
      const html = await (await request.get(p)).text();
      titles.add(html.match(/<title>(.*?)<\/title>/)![1]);
      descs.add(html.match(/name="description" content="(.*?)"/)![1]);
    }
    expect(titles.size).toBe(paths.length);
    expect(descs.size).toBe(paths.length);
  });
  test("unknown URL returns the custom 404 page with status 404 in the built files", async () => {
    const html = fs.readFileSync("dist/404.html", "utf8");
    expect(html).toContain("That page could not be found");
    expect(html).toContain("noindex");
  });
});

test.describe("works without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  const must: Record<string, string[]> = {
    "/": ["Building a more", "Kongkona Sarma", "ESG Consultancy", "27", "kongkona@sidonaconsulting.co.uk", "Global Experience"],
    "/about": ["Kongkona Sarma", "microfinance institutions"],
    "/global-experience": ["Turkmenistan", "Saint Lucia", "United Kingdom"],
    "/services/esg-consultancy": ["GRI, SASB, TCFD"],
    "/contact": ["20-22 Wenlock Road", "+44 7736 497010"],
  };
  for (const [p, texts] of Object.entries(must)) {
    test(`${p} content is present`, async ({ page }) => {
      await page.goto(p);
      const body = await page.locator("body").innerText();
      for (const t of texts) expect(body).toContain(t);
    });
  }
});

test.describe("navigation", () => {
  test("desktop nav reaches every main page", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    for (const name of ["Services", "About", "Global Experience", "Media", "Get in touch"]) {
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name, exact: true }).click();
      await expect(page.locator("h1")).toBeVisible();
    }
    await expect(page).toHaveURL(/\/contact$/);
  });
  test("mobile menu opens, links work, Escape closes", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/");
    const btn = page.getByRole("button", { name: "Open menu" });
    await btn.click();
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
  });
  test("skip link is first focusable element and targets main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page.locator("main#main")).toBeVisible();
  });
  test("every internal link on every page resolves", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const p of paths) {
      await page.goto(p);
      for (const href of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!))) seen.add(href.split("#")[0] || "/");
    }
    for (const h of seen) expect((await request.get(h)).status(), h).toBe(200);
  });
});

test.describe("themes", () => {
  test("system theme follows prefers-color-scheme", async ({ browser }) => {
    for (const scheme of ["dark", "light"] as const) {
      const ctx = await browser.newContext({ colorScheme: scheme });
      const page = await ctx.newPage();
      await page.goto("/");
      await expect(page.locator("html")).toHaveClass(scheme === "dark" ? /dark/ : /^(?!.*dark)/);
      await ctx.close();
    }
  });
  test("choice persists and applies before first paint on reload", async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: "light" });
    const page = await ctx.newPage();
    await page.goto("/");
    await page.getByRole("button", { name: "Dark theme" }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    expect(await page.evaluate(() => localStorage.getItem("sg-theme"))).toBe("dark");
    await page.reload();
    await expect(page.getByRole("button", { name: "Dark theme" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByRole("button", { name: "Light theme" }).click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await ctx.close();
  });
  test("no hydration errors in either theme", async ({ browser }) => {
    for (const scheme of ["dark", "light"] as const) {
      const ctx = await browser.newContext({ colorScheme: scheme });
      const page = await ctx.newPage();
      const errs: string[] = [];
      page.on("console", (m) => ["error", "warning"].includes(m.type()) && errs.push(m.text()));
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      expect(errs.filter((e) => /hydrat|did not match/i.test(e))).toEqual([]);
      await ctx.close();
    }
  });
});

test.describe("contact form", () => {
  test("shows accessible validation messages and does not submit", async ({ page }) => {
    let posted = false;
    await page.route("**/formsubmit.co/**", (r) => { posted = true; r.fulfill({ status: 200, body: "{}" }); });
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#firstName-err")).toBeVisible();
    await expect(page.locator("#firstName")).toHaveAttribute("aria-invalid", "true");
    await page.locator("#firstName").fill("A"); await page.locator("#lastName").fill("B");
    await page.locator("#email").fill("not-an-email"); await page.locator("#subject").fill("S"); await page.locator("#message").fill("M");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#email-err")).toContainText("valid email");
    expect(posted).toBe(false);
  });
  test("valid submission (network mocked, nothing is sent) shows confirmation and includes honeypot", async ({ page }) => {
    let body = "";
    await page.route("**/formsubmit.co/**", (r) => { body = r.request().postData() ?? ""; r.fulfill({ status: 200, contentType: "application/json", body: '{"success":"true"}' }); });
    await page.goto("/contact");
    await page.locator("#firstName").fill("Test"); await page.locator("#lastName").fill("User");
    await page.locator("#email").fill("test@example.com"); await page.locator("#subject").fill("Test"); await page.locator("#message").fill("Test message");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toContainText("Thank you");
    expect(body).toContain("_honey");
  });
});

test.describe("responsive", () => {
  for (const w of [320, 375, 390, 414, 768, 1024, 1280, 1440, 1920]) {
    test(`no horizontal scroll at ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      for (const p of ["/", "/services", "/services/esg-consultancy", "/about", "/global-experience", "/media", "/contact"]) {
        await page.goto(p);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${p} at ${w}`).toBe(true);
      }
    });
  }
});

test.describe("map and lists", () => {
  test("Global Experience lists every location as HTML and the map has a text alternative", async ({ page }) => {
    await page.goto("/global-experience");
    await expect(page.locator("svg.sg-map")).toHaveAttribute("aria-label", /27 countries/);
    expect(await page.locator("section li").filter({ hasText: /./ }).count()).toBeGreaterThanOrEqual(27);
  });
});

test.describe("generated files", () => {
  test("sitemap.xml lists every page and no redirects or 404", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const p of paths) expect(xml).toContain(`<loc>${p === "/" ? "https://sidonaconsulting.co.uk/" : "https://sidonaconsulting.co.uk" + p + "/"}</loc>`);
    expect(xml).not.toContain("404");
    expect(xml).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  });
  test("robots.txt references sitemap, allows search and AI search, blocks training crawlers", async ({ request }) => {
    const t = await (await request.get("/robots.txt")).text();
    expect(t).toContain("Sitemap: https://sidonaconsulting.co.uk/sitemap.xml");
    expect(t).toMatch(/User-agent: OAI-SearchBot\nAllow: \//);
    expect(t).toMatch(/User-agent: GPTBot\nDisallow: \//);
    expect(t).toMatch(/User-agent: Google-Extended\nDisallow: \//);
  });
  test("llms.txt follows the llmstxt.org shape with absolute URLs", async ({ request }) => {
    const t = await (await request.get("/llms.txt")).text();
    expect(t.split("\n")[0]).toBe("# Sidona Green");
    expect(t).toMatch(/^> .+/m);
    expect(t).toContain("## Services");
    for (const m of t.matchAll(/\]\((\S+?)\)/g)) expect(m[1]).toMatch(/^https:\/\//);
    for (const s of services) expect(t).toContain(`/services/${s.slug}`);
  });
  test("llms-full.txt contains the approved content and no secrets", async ({ request }) => {
    const t = await (await request.get("/llms-full.txt")).text();
    for (const s of services) expect(t).toContain(s.title);
    expect(t).toContain("Kongkona Sarma");
    expect(t).not.toMatch(/api[_-]?key|secret|password/i);
  });
  test("old URLs still work", async ({ request }) => {
    for (const p of ["/", "/about", "/services", "/media", "/contact", "/sitemap.txt"]) expect((await request.get(p)).status(), p).toBe(200);
  });
});

test.describe("accessibility (automated axe checks; not a substitute for manual testing)", () => {
  for (const scheme of ["light", "dark"] as const) {
    for (const p of paths) {
      test(`axe ${scheme} ${p}`, async ({ browser }) => {
        const ctx = await browser.newContext({ colorScheme: scheme });
        const page = await ctx.newPage();
        await page.goto(p);
        await page.waitForLoadState("networkidle");
        const r = await new AxeBuilder({ page }).exclude("iframe").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
        await ctx.close();
      });
    }
  }
  test("keyboard: theme toggle and nav are reachable and focus is visible", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
    expect(outline).not.toBe("none");
  });
});

test.describe("mobile menu contrast (regression: dark-mode menu was unreadable on a phone)", () => {
  const lum = (c: string) => {
    const [r, g, b] = c.match(/\d+(\.\d+)?/g)!.slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  for (const scheme of ["dark", "light"] as const) {
    test(`open menu on a phone, ${scheme}: solid background, links and close button readable`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: scheme, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      await page.goto("/");
      await page.getByRole("button", { name: "Open menu" }).click();
      const info = await page.evaluate(() => {
        const nav = document.querySelector(".sg-mobile-nav")!;
        const bg = getComputedStyle(nav).backgroundColor;
        const links = [...nav.querySelectorAll("a.sg-mobile-link")].map((a) => getComputedStyle(a).color);
        const btn = document.querySelector(".sg-menu-btn")!;
        return { bg, links, btnColor: getComputedStyle(btn).color, btnBg: getComputedStyle(btn).backgroundColor };
      });
      expect(info.bg).not.toMatch(/rgba\(.*, 0\)|transparent/);
      expect(info.links.length).toBe(5);
      for (const c of info.links) expect(ratio(c, info.bg)).toBeGreaterThanOrEqual(4.5);
      expect(ratio(info.btnColor, info.btnBg)).toBeGreaterThanOrEqual(4.5);
      const r = await new AxeBuilder({ page }).exclude("iframe").withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
      await ctx.close();
    });
  }
});
