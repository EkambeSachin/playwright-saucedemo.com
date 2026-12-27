const {expect} = require("@playwright/test")
exports.cartPage = class cartPage{
    constructor(page){
        this.page = page;
        this.Itemprice = page.getByText("$49.99");
        this.clickCheckout = page.getByText("Checkout"); 
    }

    async varifyPrice(){
        // await this.page.locator(this.Itemprice)
        // .filter({hasText:'49.99'})
        expect(this.Itemprice.filter({ hasText: '$49.99' }));
    }
    
    async clickOncheckOutButton(){
       // const checkoutbutton = await this.page.getByRole('button',{name:'clickCheckout'});
        // expect(checkoutbutton).toBeVisible();
        await this.clickCheckout.click();
    }
}