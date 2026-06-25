import {Page} from "@playwright/test";

export class Informations{constructor(private page:Page){}

async getProductInformation(user1:any){
    await this.page.fill("#first-name",String(user1.FirstName||""));
    await this.page.fill("#last-name",String(user1.LastName||""));
    await this.page.fill("#postal-code",String(user1.Zip||""));
    await this.page.screenshot({ path: `screenshot/information-${Date.now()}.png` });
    await this.page.locator("#continue").click();
    await this.page.screenshot({ path: `screenshot/overview-${Date.now()}.png` });
    await this.page.locator("#finish").click();
    await this.page.screenshot({ path: `screenshot/Thanks-${Date.now()}.png` });
} 
}