exports.inventoryPage = class inventoryPage {

    constructor(page){
        this.page = page;
        this.products = ".inventory_item_name ";
        this.buttonAddtoCart = "#add-to-cart";
        this.clickCartIcon = "//span[@class='shopping_cart_badge']";
    }

    async selectProduct(){
        
        const product = await this.page.locator(this.products)
        .filter({hasText:'Sauce Labs Fleece Jacket'})
        .click();
    }

    async clickOnaddToCartButton(){
        await this.page.locator(this.buttonAddtoCart).click();
    }

    async clickOnCartIcon(){
        await this.page.locator(this.clickCartIcon).click();
    }
}
