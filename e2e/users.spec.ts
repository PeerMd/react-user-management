import { test, expect } from "@playwright/test";

test("user CRUD flow", async ({ page }) => {
  // Open application
  await page.goto("/");

  // Verify users are displayed
  await expect(page.getByText("Arun Kumar")).toBeVisible();

  // Create user
  await page.getByRole("button", { name: /add user/i }).click();

  await page.getByLabel("Full Name").fill("Mohammed Test");
  await page.getByLabel("Email").fill("mohammed@test.com");
  await page.getByLabel("Role").fill("Frontend Developer");

  await page
    .getByRole("button", { name: /add user/i })
    .last()
    .click();

  await expect(page.getByText("Mohammed Test")).toBeVisible();

  // Edit user
  await page.getByRole("button", { name: /edit/i }).last().click();

  await page.getByLabel("Full Name").fill("Mohammed Updated");
  await page.getByRole("button", { name: /update user/i }).click();

  await expect(page.getByText("Mohammed Updated")).toBeVisible();

  // Delete user
  page.on("dialog", (dialog) => dialog.accept());

  await page
    .getByRole("button", { name: /delete/i })
    .last()
    .click();

  await expect(page.getByText("Mohammed Updated")).not.toBeVisible();
});
