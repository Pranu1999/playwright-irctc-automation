export class HomePage{
    constructor(page){
        this.page = page;
        this.fromStation = page.getByRole('searchbox', {name:'Enter From station. Input is Mandatory.'});
        this.toStation = page.getByRole('searchbox',{name:'Enter To station. Input is Mandatory.'});
        this.journeyDate = page.locator('.ng-tns-c69-9').nth(2);
        this.searchButton = page.getByRole('button',{name:' Search Trains '});
        this.swapButton = page.locator('.fa.fa-exchange').nth(0);
        this.stationDropdown = page.locator('ul[role="listbox"]');
        this.flightsMenu = page.locator('[class="allcircle circleone"]');
        this.hotelsMenu = page.locator('[class="allcircle circletwo"]');
        this.searchError = page.locator('.ui-toast-detail');
        this. helpLink = page.getByRole('button',{name:'Help & Support'});
    }
    async navigateToIRCTC(){
        await this.page.goto('https://www.irctc.co.in/nget/train-search');
         const okButton = this.page.getByRole('button', { name: 'OK' }).first();

    if (await okButton.isVisible()) {
        await okButton.click();
    }
    }
    async enterFromStation (fStation){
        await this.fromStation.fill(fStation);
    }
    async enterToStation(tStation){ 
        await this.toStation.fill(tStation);
    }
    async clickSearch(){
        await this.searchButton.click();
    }
    async swapStation(){
        await this.swapButton.click();
    }
    async clickFlights(){
        await this.flightsMenu.click();
    }
    async clickHotels (){
        await this.hotelsMenu.click();
    }
    async getValidationMessage() {
   return await this.searchError.textContent();
    }
    async clickHelpSupport(){
        await this.helpLink.click();
    }
    
}