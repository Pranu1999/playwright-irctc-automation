export class TrainListPage {
    constructor(page){

this.page = page

this.trainCard = page.locator('.form-group.no-pad.col-xs-12.bull-back.border-all');
this.trainName = page.locator('.train-heading');
this.departureTime = this.trainCard.locator('.time').first();
this.arrivalTime = this.trainCard.locator('.pull-right .time').nth(0);
this.durationTime = this.trainCard.locator('.line-hr span');
this.classAvailability = this.trainCard.locator('.pre-avl strong');
this.modifySearchButton = page.getByText('Modify Search').first();
this.journeyDate = page.getByPlaceholder('DD/MM/YYYY *').first();
}
async verifyTrainListVisible() {
   await this.trainCard.first().waitFor({ state: 'visible' });
   return true;
}
async getTrainCount() {
   return await this.trainCard.count();
}
async getFirstTrainName() {
   return await this.trainName.first().textContent();
}
async getFirstTrainDepartureTime() {
   return await this.departureTime.first().textContent();
}
async getFirstTrainArrivalTime() {
   return await this.arrivalTime.first().textContent();
}
async getFirstTrainDuration() {
   return await this.durationTime.first().textContent();
}
async getAvailableClasses() {
   return await this.classAvailability.allTextContents();
}
async clickModifySearch(){
   await this.modifySearchButton.click()
}
async selectJourneyDate(date) {
 await this.journeyDate.click();
  await this.page.locator(`//a[text()='${date}']`).click();
}
}