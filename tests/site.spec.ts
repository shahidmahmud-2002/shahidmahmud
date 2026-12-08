import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test("Homepage at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "ShahidMahmud.",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    if (width <= 1000) {
      const toggle = page.getByRole("button", { name: "Open menu" });
      await toggle.click();
      await page.keyboard.press("Escape");
      await expect(toggle).toBeFocused();
      await toggle.click();
    }
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Services" })
      .click();
    await expect(page).toHaveURL(/\/services\/?$/);
    const audit = page
      .locator(".directory-grid article")
      .filter({ hasText: "Business & Marketing Audit" });
    await expect(
      audit.getByText("Advertising Account Audit", { exact: true }),
    ).toBeVisible();
    await expect(
      audit.getByRole("link", {
        name: "Discuss Business & Marketing Audit on WhatsApp",
      }),
    ).toHaveAttribute("href", /wa\.me\/8801537608390\?text=/);
    await page.locator(".bar .btn").click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("address a").first()).toHaveAttribute(
      "href",
      "https://wa.me/8801537608390",
    );
    expect(errors).toEqual([]);
  });
}
test("Accessibility, SEO and publishing defaults", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.getByText("Results Through Real Experience")).toHaveCount(
    0,
  );
  await expect(page.getByRole("button", { name: "Subscribe" })).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Send Inquiry" }),
  ).toBeDisabled();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://shahidmahmud.com",
  );
  expect(
    JSON.parse(
      await page.locator('script[type="application/ld+json"]').innerText(),
    )["@graph"],
  ).toHaveLength(2);
  const broken = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .filter(
          (a) =>
            !document.getElementById((a.getAttribute("href") || "").slice(1)),
        )
        .map((a) => a.textContent),
    );
  expect(broken).toEqual([]);
  for (const url of ["/", "/privacy", "/services"]) {
    await page.goto(url);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  }
  for (const route of [
    "/robots.txt",
    "/sitemap.xml",
    "/images/social-preview.png",
    "/icon.svg",
  ]) {
    expect((await request.get(route)).ok()).toBeTruthy();
  }
});
test("Validation and unavailable providers", async ({ request }) => {
  const valid = {
    name: "Test Person",
    business: "Test",
    email: "test@example.com",
    phone: "+8801700000000",
    industry: "Education",
    budget: "Not decided yet",
    services: ["Marketing Consultancy"],
    consent: true,
    challenge: "Testing server validation.",
  };
  for (const [url, data, status] of [
    ["contact", valid, 503],
    ["contact", { ...valid, email: "bad" }, 422],
    ["contact", { ...valid, website: "file:///tmp" }, 422],
    ["newsletter", { email: valid.email, consent: false }, 422],
    ["newsletter", { email: valid.email, consent: true }, 503],
    ["newsletter", { email: valid.email, companyFax: "spam" }, 422],
  ] as const) {
    expect((await request.post("/api/" + url, { data })).status()).toBe(status);
  }
  expect(
    (
      await request.post("/api/contact", {
        data: valid,
        headers: { origin: "https://example.org" },
      })
    ).status(),
  ).toBe(403);
});

test("Language preference follows navigation and survives a reload", async ({
  page,
}) => {
  await page.goto("/");
  const picker = page
    .locator("header")
    .getByRole("group", { name: "Language" });
  await expect(
    picker.getByRole("button", { name: "English", pressed: true }),
  ).toBeVisible();
  await picker.getByRole("button", { name: "বাংলা" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "bn");
  await expect(page.locator("#home h1")).toHaveText("শাহিদমাহমুদ.");
  await expect(
    page.getByRole("checkbox", { name: "পারফরম্যান্স মার্কেটিং", exact: true }),
  ).toHaveAttribute("value", "Performance Marketing");
  await page.getByRole("link", { name: "সব সার্ভিস দেখুন" }).click();
  await expect(page).toHaveURL(/\/services\/?$/);
  const inquiry = page.getByRole("link", {
    name: "পারফরম্যান্স মার্কেটিং নিয়ে WhatsApp-এ কথা বলুন",
  });
  await expect(inquiry).toBeVisible();
  expect(
    new URL((await inquiry.getAttribute("href"))!).searchParams.get("text"),
  ).toContain("পারফরম্যান্স মার্কেটিং");
  await page.reload();
  await expect(inquiry).toBeVisible();
  await page.getByRole("link", { name: "প্রাইভেসি পলিসি" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "প্রাইভেসি পলিসি",
  );
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Privacy Policy",
  );
});

test("Direct Bengali link and footer language picker", async ({ page }) => {
  await page.goto("/services?lang=bn#services-top");
  await expect(page.locator("html")).toHaveAttribute("lang", "bn");
  const picker = page.locator("footer .language-switch");
  await expect(
    picker.getByRole("button", { name: "বাংলা", pressed: true }),
  ).toBeVisible();
  await picker.getByRole("button", { name: "English" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveURL(/#services-top$/);
});
