import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { lang: "fr", path: "/", title: /développeur full-stack senior/u },
  { lang: "en", path: "/en", title: /senior full-stack developer/u },
];
const MAX_KIB = 80;

for (const { lang, path, title } of PAGES) {
  test(`${path} s'affiche, sans JavaScript et sous ${MAX_KIB} Kio`, async ({
    page,
  }) => {
    const problems: string[] = [];
    const types: string[] = [];
    let bytes = 0;
    page.on("console", (message) => {
      if (message.type() === "error") {
        problems.push(message.text());
      }
    });
    page.on("response", async (response) => {
      types.push(response.request().resourceType());
      if (!response.ok()) {
        problems.push(`${response.status()} ${response.url()}`);
      }
      bytes += (await response.request().sizes()).responseBodySize;
    });

    await page.goto(path, { waitUntil: "networkidle" });

    await expect(page).toHaveTitle(title);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /florin cuzeac/u
    );
    expect(problems).toEqual([]);
    expect(types).not.toContain("script");
    expect(bytes / 1024).toBeLessThan(MAX_KIB);
  });

  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} est accessible en thème ${colorScheme}`, async ({
      page,
    }) => {
      await page.emulateMedia({
        colorScheme,
        reducedMotion: "reduce",
      });
      await page.goto(path);
      for (const summary of await page.locator("summary").all()) {
        await summary.click();
      }
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
    });
  }

  test(`${path} tient sur un téléphone`, async ({ page }) => {
    await page.setViewportSize({ height: 700, width: 320 });
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("les missions se déplient", async ({ page }) => {
  await page.goto("/");
  const mission = page.getByText("création d'un annuaire interne");
  await expect(mission).toBeHidden();
  await page.getByText("Économat des Armées").click();
  await expect(mission).toBeVisible();
});

test("une certification se déplie sur son image", async ({
  page,
}) => {
  await page.goto("/");
  const image = page.getByRole("img", { name: /SEO Fundamentals/u });
  await expect(image).toBeHidden();
  await page
    .getByRole("heading", { name: "Next.js SEO Fundamentals" })
    .click();
  await expect(image).toBeVisible();
  await expect(image).toHaveJSProperty("naturalWidth", 1472);
});

test("chaque logo est dessiné", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("list").filter({ hasText: "PostgreSQL" })
  ).toHaveCount(1);
  const missing = await page
    .locator("use")
    .evaluateAll((uses) =>
      uses
        .map((use) => use.getAttribute("href") ?? "")
        .filter((href) => !document.querySelector(href))
    );
  expect(missing).toEqual([]);
});

test("les liens internes répondent", async ({ page, request }) => {
  await page.goto("/");
  const links = await page.locator("a[href^='/']").all();
  for (const link of links) {
    const href = await link.getAttribute("href");
    expect((await request.get(href ?? "")).status(), href ?? "").toBe(
      200
    );
  }
});

for (const [from, to] of [
  ["/articles", "/"],
  ["/utils/regex-tester", "/"],
  ["/en/articles/my-stack", "/en"],
  ["/en/cv", "/en"],
]) {
  test(`${from} renvoie vers ${to}`, async ({ request }) => {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers().location).toBe(to);
  });
}

test("une adresse inconnue répond 404", async ({ page }) => {
  const response = await page.goto("/nulle-part");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "404"
  );
});
