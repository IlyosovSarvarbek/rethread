import { expect, test } from "@playwright/test";
import { access } from "node:fs/promises";
import products from "../data/products.json";
import services from "../data/services.json";
import transformations from "../data/transformations.json";
import workshops from "../data/workshops.json";
import { inquiryMessage, orderMessage, telegramUrl } from "../lib/telegram";

const core = ["/", "/shop", "/services", "/transform", "/transformations", "/workshops", "/my-second-story", "/about", "/contact", "/faq", "/privacy", "/terms"];
const dataRoutes = [
  ["/shop", products], ["/services", services], ["/transformations", transformations], ["/workshops", workshops],
] as const;

test("every main and data-driven route loads and unknown slugs return 404", async ({ request }) => {
  const routes = core.concat(dataRoutes.flatMap(([base, entries]) => entries.map(({ slug }) => `${base}/${slug}`)));
  for (const route of routes) {
    expect((await request.get(route)).status(), route).toBe(200);
  }
  for (const route of ["/does-not-exist", ...dataRoutes.map(([base]) => `${base}/does-not-exist`)]) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(404);
    expect(await response.text()).toContain("This page has moved on.");
  }

  for (const product of products) {
    for (const { src } of product.images) await access(`public${src}`);
  }
});

test("search, sort, categories, availability and filter reset", async ({ page }) => {
  await page.goto("/shop");
  const search = page.getByRole("searchbox", { name: "Search products" });
  const count = page.getByRole("status");
  await expect(count).toHaveText("Showing 12 of 12 products");

  await search.fill("RT-006");
  await expect(count).toHaveText("Showing 1 of 12 products");
  await expect(page.locator(".product-grid")).toContainText("The Color Story Tote");
  await search.fill("zz-no-result");
  await expect(page.getByRole("heading", { name: "Nothing matches your current filters." })).toBeVisible();
  await page.getByRole("button", { name: "Reset all filters" }).click();
  await expect(count).toHaveText("Showing 12 of 12 products");

  await page.getByRole("button", { name: "Denim jackets" }).click();
  await expect(count).toHaveText("Showing 2 of 12 products");
  await page.getByRole("checkbox", { name: "Available only" }).check();
  await expect(count).toHaveText("Showing 1 of 12 products");
  await page.getByRole("button", { name: "Clear filters" }).click();
  const sort = page.getByRole("combobox", { name: "Sort products" });
  await sort.selectOption("ascending");
  await expect(page.locator(".product-card").first()).toContainText("RT-011");
  await sort.selectOption("descending");
  await expect(page.locator(".product-card").first()).toContainText("RT-002");

  await page.goto("/shop?category=tote-bags");
  await expect(count).toHaveText("Showing 2 of 12 products");
});

test("product gallery, order draft and personalization", async ({ page }) => {
  await page.goto("/shop/color-story-tote");
  await expect(page.getByRole("heading", { name: "The Color Story Tote", level: 1 })).toBeVisible();
  await expect(page.locator(".gallery-main img")).toBeVisible();
  await page.getByRole("button", { name: "Next image" }).click();
  await expect(page.locator(".gallery-main figcaption")).toContainText("Stitching study");
  await page.getByRole("button", { name: "Add initials" }).click();
  await page.getByRole("textbox", { name: "Initials" }).fill("A&B");
  await expect(page.locator(".message-text")).toContainText("embroidered initials A&B");
  await expect(page.locator(".message-text")).toContainText("Product ID: RT-006");
  const link = page.getByRole("link", { name: "Order via Telegram" });
  if (telegramUrl("")) await expect(link).toBeVisible();
  if (await link.count()) {
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.searchParams.get("text")).toContain("A&B");
    expect(url.hostname).toBe("t.me");
  } else {
    await expect(page.getByRole("button", { name: "Order via Telegram" })).toBeDisabled();
    await expect(page.getByText("The studio’s Telegram account hasn’t been configured yet.")).toBeVisible();
  }
  await page.getByText("Materials & dimensions").click();
  await expect(page.getByText(/reclaimed cotton shirting in mustard/i)).toBeVisible();

  await page.goto("/shop/reworked-jacket");
  await expect(page.getByText("Archive · Unavailable").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask about a similar piece" })).toHaveAttribute("href", "/transform");
});

test("encoded Telegram messages preserve symbols, names and line breaks", () => {
  const order = orderMessage({ id: "RT-006", name: "The Color Story Tote" }, "A&B");
  const inquiry = inquiryMessage("#MySecondStory", [["Story", "Denim + patches & thread"], ["Notes", " "]]);
  for (const message of [order, inquiry]) {
    const url = new URL(telegramUrl(message, " @example_studio ")!);
    expect(url.origin + url.pathname).toBe("https://t.me/example_studio");
    expect(url.searchParams.get("text")).toBe(message);
    expect(url.hash).toBe("");
  }
  expect(inquiry).not.toContain("Notes:");
  expect(telegramUrl(order, "https://t.me/other")).toBeNull();
  expect(telegramUrl(order, "")).toBeNull();
});

test("transformation, campaign, contact, repair and workshop drafts", async ({ page }) => {
  const prepare = () => page.getByRole("button", { name: "Prepare Telegram message" }).click();
  await page.goto("/transform");
  await page.getByLabel("Garment type").selectOption("Jeans");
  await page.getByLabel("Desired service").selectOption("Clothing repair and alterations");
  await page.getByLabel("Creative direction").selectOption("Visible mending");
  await page.getByLabel("Notes").fill("Keep the original seam.");
  await prepare();
  await expect(page.locator(".message-text")).toContainText("Creative direction: Visible mending");

  await page.goto("/my-second-story");
  await page.getByRole("link", { name: "Share your story" }).click();
  await page.getByLabel("Garment type").selectOption("Jacket");
  await page.getByLabel("Your garment’s story").fill("My favourite jacket from art class.");
  await prepare();
  await expect(page.locator(".message-text")).toContainText("#MySecondStory");
  await expect(page.locator(".message-text")).toContainText("My favourite jacket from art class.");

  await page.goto("/contact");
  await page.getByLabel("Topic").selectOption("Workshops");
  await page.getByLabel("Message", { exact: true }).fill("Are beginner sessions planned?");
  await prepare();
  await expect(page.locator(".message-text")).toContainText("Topic: Workshops");

  await page.goto("/services/repair-and-alterations");
  await prepare();
  await expect(page.locator(".message-text")).toContainText("Clothing repair and alterations");

  await page.goto("/workshops/create-your-own-tote");
  await prepare();
  await expect(page.locator(".message-text")).toContainText("Create Your Own Tote Bag");
});

test("interactive comparison follows keyboard input", async ({ page }) => {
  await page.goto("/transformations/jeans-to-denim-bag");
  const slider = page.getByRole("slider", { name: "Compare before and after" });
  await slider.focus();
  await slider.press("End");
  await expect(slider).toHaveValue("100");
  await expect(slider).toHaveAttribute("aria-valuetext", "100% after");
  await slider.press("Home");
  await expect(slider).toHaveValue("0");
});

test("desktop pins advance with scroll and clean up on navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(".pin-spacer")).toHaveCount(2);

  await page.locator("#transformation").evaluate((section) => window.scrollTo(0, window.scrollY + section.getBoundingClientRect().top + 350));
  await expect.poll(() => page.locator("[data-transform-progress]").evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).a)).toBeGreaterThan(.25);

  await page.locator("#collection").evaluate((section) => window.scrollTo(0, window.scrollY + section.getBoundingClientRect().top + 600));
  await expect.poll(() => page.locator("[data-collection-track]").evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41)).toBeLessThan(-300);

  await page.getByRole("navigation", { name: "Primary", exact: true }).getByRole("link", { name: "Shop", exact: true }).click();
  await expect(page.getByRole("heading", { name: "THE COLLECTION" })).toBeVisible();
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveClass(/\blenis\b/);
});

test("mobile menus, mobile filters and reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const stages = page.getByRole("region", { name: "Transformation stages" });
  await stages.focus();
  await expect(stages).toBeFocused();
  await stages.press("ArrowRight");
  await expect.poll(() => stages.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const openMenu = page.getByRole("button", { name: "Open menu" });
  await openMenu.click();
  await expect(page.getByRole("dialog", { name: "Site menu" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(openMenu).toBeFocused();
  await openMenu.click();
  await page.getByRole("navigation", { name: "Mobile primary" }).getByRole("link", { name: "Shop", exact: true }).click();
  await expect(page).toHaveURL(/\/shop$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const filters = page.getByRole("button", { name: "Filters", exact: true });
  const sort = page.getByRole("combobox", { name: "Sort products" });
  await expect(sort).toBeHidden();
  await filters.click();
  await expect(sort).toBeVisible();
  await sort.selectOption("descending");
  await expect(page.locator(".product-card").first()).toContainText("RT-002");
});

for (const width of [1440, 1280, 768, 390, 360]) {
  test(`editorial routes render without page overflow or broken images at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width >= 1000 ? 900 : 844 });
    const runtimeErrors: string[] = [];
    page.on("pageerror", (error) => runtimeErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") runtimeErrors.push(message.text());
    });
    for (const route of ["/", "/shop", "/shop/color-story-tote", "/my-second-story"]) {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect.poll(() => page.evaluate(() => {
        const image = [...document.images].find((item) => item.getBoundingClientRect().top < innerHeight);
        return image ? image.complete && image.naturalWidth > 0 : false;
      })).toBe(true);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, route).toBeLessThanOrEqual(1);
    }
    expect(runtimeErrors).toEqual([]);
  });
}
