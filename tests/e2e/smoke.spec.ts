import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["", "/projects", "/projects/00-backend", "/metrics", "/about"];

for (const locale of ["pt", "en"]) {
  for (const path of pages) {
    test(`${locale}${path || "/"} renders, has the right lang and no a11y violations`, async ({ page }) => {
      const resp = await page.goto(`/${locale}${path}`);
      expect(resp?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale === "pt" ? "pt-BR" : "en");
      await expect(page.locator("h1")).toHaveCount(1);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    });
  }
}

test("root redirects by Accept-Language", async ({ browser }) => {
  const en = await browser.newContext({ locale: "en-US", extraHTTPHeaders: { "Accept-Language": "en-US,en;q=0.9,pt;q=0.1" } });
  const page = await en.newPage();
  await page.goto("/");
  expect(new URL(page.url()).pathname).toBe("/en");
  await en.close();
});

test("language switch keeps the current page", async ({ page }) => {
  await page.goto("/pt/projects/00-backend");
  await page.getByRole("link", { name: "Read in English" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/00-backend$/);
});

test("unknown page shows the localized 404", async ({ page }) => {
  const resp = await page.goto("/en/does-not-exist");
  expect(resp?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("case study has hreflang alternates", async ({ page }) => {
  await page.goto("/pt/projects/00-backend");
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/en\/projects\/00-backend$/);
});

test("jobs demo falls back to the recorded sample without the API", async ({ page }) => {
  await page.goto("/en/projects/00-backend");
  const demo = page.getByTestId("jobs-demo");
  await expect(demo).toContainText("recorded sample");
  await expect(demo.getByRole("listitem")).toHaveCount(2);
});

test("every internal link resolves", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const locale of ["pt", "en"]) {
    for (const path of pages) {
      await page.goto(`/${locale}${path}`);
      const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
      hrefs.forEach((h) => seen.add(h));
    }
  }
  for (const href of seen) {
    const resp = await request.get(href);
    expect(resp.status(), href).toBeLessThan(400);
  }
});
