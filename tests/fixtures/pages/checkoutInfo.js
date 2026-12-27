exports.checkoutInfo = class CheckoutInfo{
    constructor(page){
        this.page = page;
        this.fname = page.getByPlaceholder('First Name');
        this.lname = page.getByPlaceholder('Last Name');
        this.zipcode = page.getByPlaceholder('Zip/Postal Code');
        this.buttonCountinue = page.locator('#continue');
    }

    async enterUserInfo(firstname, lastname, zipcode){
        await this.fname.fill(firstname);
        await this.lname.fill(lastname);
        await this.zipcode.fill(zipcode);
    }

    async clickOnContinue(){
        await this.buttonCountinue.click();
    }

    
}