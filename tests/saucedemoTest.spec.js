import {test, expect } from "playwright/test";
import { loginPage } from "./fixtures/pages/loginPage";
import { inventoryPage } from "./fixtures/pages/inventoryPage";
import { cartPage } from "./fixtures/pages/cartPage";
import { checkoutInfo } from "./fixtures/pages/checkoutInfo";
import { checkoutOverview } from "./fixtures/pages/checkoutOverview";
import { checkoutComplet } from "./fixtures/pages/checkoutComplet";


const data = require("./test-data/test-Data.json");


test.describe.serial('test work flow', ()=>{
let page;

test.beforeAll('user can login app', async({browser})=>{
    page=await browser.newPage();
    const login = new loginPage(page);
    
    await login.goto(data.URL);
    await expect(page).toHaveTitle("Swag Labs");
    await login.enterUsername(data.username);
    await login.enterPassword(data.password);
    //await login.varifyLoginPage(data.username, data.password);
    await login.clickOnLogin();
})

test.afterAll('tearDown', async()=>{
    await page.close();
})

test('user can select product', async ()=>{
    const inventory = new inventoryPage(page);
    await expect(page).toHaveTitle('Swag Labs');
    await inventory.selectProduct();
    await inventory.clickOnaddToCartButton();
    await inventory.clickOnCartIcon();
   
})

test('check product description', async()=>{
const cart = new cartPage(page);

    await cart.varifyPrice();
    await cart.clickOncheckOutButton();
})

test('user should fill required information', async()=>{
    const info = new checkoutInfo(page);
    await info.enterUserInfo(data.firstname, data.lastname, data.zipcode);
    await info.clickOnContinue();
})

test('check product details', async()=>{

    const overview = new checkoutOverview(page);
    await overview.checkoutOverviewPagetitle(data.overview.overviewTitle, 
        data.overview.productname, 
        data.overview.paymentinfoLabel, 
        data.overview.shipping, 
        data.overview.totalPrice, data.overview.tax, 
        data.overview.total);
    await overview.clickOnFinish();
         
})

test('user will see order complete message', async()=>{
    const completed = new checkoutComplet(page);
    await completed.validatecheckoutCompletePage(data.complete.header)
    await completed.clickBackButton();
})
});