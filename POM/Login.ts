import {Page} from "@playwright/test";

export class Login{constructor(private page:Page){}


    async loginpage(user:any){
  await this.page.goto("https://www.saucedemo.com/");
  await this.page.fill("#user-name",String(user.Username||""));
   await this.page.fill("#password",String(user.Password||""));
   await this.page.screenshot({
  path: `Screenshot/loginpage-${Date.now()}.png`
});
  await this.page.locator("#login-button").click();



    }
}
