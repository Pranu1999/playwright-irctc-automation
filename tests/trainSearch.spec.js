import {test, expect} from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test('Valid Search train between two stations', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigateToIRCTC();

    await homePage.enterFromStation('PUNE');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await homePage.enterToStation('MUMBAI');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await homePage.clickSearch();
   await expect(page).toHaveURL(/train-search/);

   await page.locator('app-train-list').first().waitFor();
   await expect(page.locator('app-train-list')).toBeVisible();

});
test('Station Auto Suggestion Validation', async({page})=>{
    const homePage = new HomePage(page);

    await homePage.navigateToIRCTC();
    await homePage.enterFromStation('PUNE');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(homePage.stationDropdown.first()).toBeVisible();
    
    await expect(homePage.fromStation).not.toHaveValue('PUNE');
});
test('Swap Station Functionality', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigateToIRCTC();

    await homePage.enterFromStation('PUNE');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await homePage.enterToStation('MUMBAI');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    const fromBefore = await homePage.fromStation.inputValue();
    const toBefore = await homePage.toStation.inputValue();
    await homePage.swapButton.click();
    const fromAfter = await homePage.fromStation.inputValue();
    const toAfter = await homePage.toStation.inputValue();
    expect(fromAfter).toBe(toBefore);
    expect(toAfter).toBe(fromBefore);
})
