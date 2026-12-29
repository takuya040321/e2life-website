import { expect, test } from "@playwright/test";

test.describe("navigation", () => {
  test("loads home page", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "AI を、ひとつの組織のように経営するエンジニア",
    );
  });

  test("navigates to contact page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByRole("link", { name: "お問い合わせ" }).click();
    await expect(page).toHaveURL(/\/contact/);
    await expect(page.getByRole("heading", { level: 2, name: "お問い合わせ" })).toBeVisible();
  });

  test("navigates to ai page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("banner").getByRole("link", { name: "AI活用" }).click();
    await expect(page).toHaveURL(/\/ai/);
    await expect(page.getByRole("heading", { level: 2, name: "AI 活用" })).toBeVisible();
  });

  test("logo links back to home", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("link", { name: "e2life" }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
