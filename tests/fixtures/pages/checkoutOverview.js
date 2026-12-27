const {expect} = require("@playwright/test");
exports.checkoutOverview = class checkoutOverview{

    constructor(page){
        this.page = page;
        this.pageTitle = page.getByText("Checkout: Overview");
        this.itemName = page.getByText("Sauce Labs Fleece Jacket");
        this.paymentInfo = page.locator("[data-test = 'payment-info-label']");
        this.shippingInfo = page.locator("[data-test = 'shipping-info-label']");
        this.priceTotal = page.locator("[data-test = 'subtotal-label']");
        this.taxLabel = page.locator("[data-test = 'tax-label']");
        this.totalLabel = page.locator("[data-test = 'total-label']");
        this.finishButton = page.getByRole('button', {name:'finish'});
    }

    async checkoutOverviewPagetitle(overviewTitle){
        await expect(this.pageTitle).toContainText(overviewTitle);
    }

    async addedItem(productname){
        await expect(this.itemName).toContainText(productname)
    }

    async paymentInformation(paymentinfoLabel, shipping, totalPrice, tax, total){
        await expect(this.paymentInfo).toHaveText(paymentinfoLabel);
        await expect(this.shippingInfo).toHaveText(shipping);
        await expect(this.priceTotal).toHaveText(totalPrice);
        await expect(this.taxLabel).toHaveText(tax);
        await expect(this.totalLabel).toHaveText(total);
    }
    async clickOnFinish(){
        await this.finishButton.click();
    }

    
}