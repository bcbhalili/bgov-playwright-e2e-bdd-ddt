import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";
const { Given, When, Then } = createBdd();

Given('the user is in Playwright home page', async ({ page }) => {
    await page.goto('https://playwright.dev/')
});

Then('the title of Playwright home page contains Playwright', async ({ page }) => {
    await expect(page).toHaveTitle(/Playwright/)
});

When('the user clicks the Get started link', async ({ page }) => {
    await page.getByRole('link', { name: 'Get started' }).click()
});

Then('the user expects the page to have a heading with the name of Installation', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});