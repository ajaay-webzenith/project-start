import { expect, test } from "@playwright/test";

const TASKS_URL_PATTERN = /\/tasks/u;

test("home page renders and navigates to tasks", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "TypeScript Full-Stack Starter" })
  ).toBeVisible();

  await page.getByRole("link", { name: "Open Tasks Example" }).click();

  await expect(page).toHaveURL(TASKS_URL_PATTERN);
  await expect(page.getByRole("heading", { name: "Tasks" })).toBeVisible();
});
