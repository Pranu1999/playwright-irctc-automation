import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Homepage Navigation Validation', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToIRCTC();
    await expect(page).toHaveTitle(/IRCTC/);

     const [flightPage] = await Promise.all([
        page.waitForEvent('popup'),
        homePage.clickFlights()
    ]);
    await expect(flightPage).toHaveURL(/air\.irctc\.co\.in/);
    await flightPage.close();

   const [hotelPage] = await Promise.all([
        page.waitForEvent('popup'),
        homePage.clickHotels()
   ]);
   await expect(hotelPage).toHaveURL(/hotel/);
});

test('Footer Link Navigation', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.navigateToIRCTC();
    await page.locator('text=Help & Support').scrollIntoViewIfNeeded();

    const [helpPage] = await Promise.all([
        page.waitForEvent('popup'),
        homePage.clickHelpSupport()
    ]);

    await expect(helpPage).toHaveURL(/irctc/);

});