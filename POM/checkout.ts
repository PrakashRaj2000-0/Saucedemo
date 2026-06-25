import {Page} from "@playwright/test";  

export class checkout {
    constructor(private page: Page) {}
 async checkoutproducts() {

    await this.page.locator("#checkout").click();
    await this.page.screenshot({ path: `screenshot/checkout-${Date.now()}.png` });
   
 }}