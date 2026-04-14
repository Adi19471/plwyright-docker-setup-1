import { test, expect } from "@playwright/test";

test("Google search test", async ({ page }) => {
  await page.goto("https://www.google.com/");

  await page.waitForTimeout(2000);

  await page.locator("textarea[name='q']").fill("playwright");

  await page.keyboard.press("Enter");

  await page.waitForTimeout(3000);

  await expect(page).toHaveURL(/search/);
});