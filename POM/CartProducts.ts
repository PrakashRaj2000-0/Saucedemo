import {Page} from "@playwright/test";

export class CartProducts{constructor(private page:Page){}

async AddProductsToCart() {
  
    await this.page.locator("#add-to-cart-sauce-labs-backpack").click();
    await this.page.locator("#add-to-cart-sauce-labs-bike-light").click();
    await this.page.locator("#add-to-cart-sauce-labs-bolt-t-shirt").click();
    await this.page.locator("#add-to-cart-sauce-labs-fleece-jacket").click();
    await this.page.locator("#add-to-cart-sauce-labs-onesie").click();
    await this.page.locator('[id="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await this.page.screenshot({ path: `screenshot/cart-${Date.now()}.png` });
    await this.page.locator(".shopping_cart_link").click(); 
    await this.page.screenshot({ path: `screenshot/cart1-${Date.now()}.png` });
 }


}