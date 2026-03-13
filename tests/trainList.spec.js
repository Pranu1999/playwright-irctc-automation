import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { TrainListPage } from "../pages/trainListPage";

let homePage;
let trainListPage;

test.beforeEach(async ({ page }) => {

    homePage = new HomePage(page);
    trainListPage = new TrainListPage(page);

    await homePage.navigateToIRCTC();

    await homePage.enterFromStation('PUNE');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await homePage.enterToStation('MUMBAI');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');

    await homePage.clickSearch();

});

test('Train List Visible', async () => {

    const trainVisible = await trainListPage.verifyTrainListVisible();
    await expect(trainVisible).toBeTruthy();

    const count = await trainListPage.getTrainCount();
    await expect(count).toBeGreaterThan(0);

});


test('Train Details Validation', async () => {

    const trainName = await trainListPage.getFirstTrainName();
    console.log(trainName);
    await expect(trainName).toBeTruthy();

    const departure = await trainListPage.getFirstTrainDepartureTime();
    const arrival = await trainListPage.getFirstTrainArrivalTime();

    console.log(departure);
    console.log(arrival);

    await expect(departure).toBeTruthy();
    await expect(arrival).toBeTruthy();

    const duration = await trainListPage.getFirstTrainDuration();
    console.log(duration);
    await expect(duration).toBeTruthy();

    const classes = await trainListPage.getAvailableClasses();
    await expect(classes.length).toBeGreaterThan(0);

});


test('Modify Search Functionality', async () => {

    await trainListPage.selectJourneyDate('24');
    await trainListPage.clickModifySearch();

    await expect(trainListPage.trainCard.first()).toBeVisible();

});