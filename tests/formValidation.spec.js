import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

let homePage;

test.beforeEach(async ({ page }) => {

    homePage = new HomePage(page);
    await homePage.navigateToIRCTC();

});

test('Empty Search Validation', async () => {

    await homePage.clickSearch();

    const message = await homePage.getValidationMessage();
    console.log(message);

    await expect(message).toContain('Please submit correct input');

});

test('Only From Station Filled Validation', async ({ page }) => {

    await homePage.enterFromStation('PUNE');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await homePage.clickSearch();

    const message = await homePage.getValidationMessage();
    console.log(message);

    await expect(message).toContain('Please submit correct input');

});

test('Same From and To Station Validation', async ({ page }) => {

    await homePage.enterFromStation('PUNE');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await homePage.enterToStation('PUNE');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await homePage.clickSearch();

    const message = await homePage.getValidationMessage();
    console.log(message);

    await expect(message).toContain('Origin and destination can"t be same.');

});