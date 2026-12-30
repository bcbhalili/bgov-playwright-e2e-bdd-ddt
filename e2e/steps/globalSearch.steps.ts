import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";
const { Given, When, Then } = createBdd();

Given('the user is in the BetterGovPH Home Page', async ({ page }) => {
    await page.goto('https://bettergov.ph')     // goto() is used to open a browser session and direct according to URL
});

When('the user fills the {string} in the global search', async ({ page }, searchTerm: string) => {
    await page.getByPlaceholder('Search for services, directory items...').fill(searchTerm)
});

When('the user clicks on the {string} in the global results', async ({ page }, searchResult: string) => {
    await page.getByRole('link', { name: searchResult }).click()
});

Then('the user is in the {string}', async ({ page }, resultUrl: string) => {
    const newPage = await page.waitForEvent('popup')
    await expect(newPage.url()).toEqual(resultUrl)
});