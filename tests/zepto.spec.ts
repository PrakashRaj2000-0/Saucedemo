import { test, expect } from '@playwright/test';
import { Login } from '../POM/Login';
import { ExcelUtils } from '../Utils/ExcelUtils';
import { CartProducts } from '../POM/CartProducts'; 
import { checkout } from '../POM/checkout'; 
import { Informations } from '../POM/Informations'; 
test('Saucedemo_Login', async ({ page }) => {
const data=ExcelUtils.readExcelFile("Saucedemo.xlsx","Sheet1");

for(const user of data){



    const login1= new Login(page);
    await login1.loginpage(user);
    const cart=new CartProducts(page);
    await cart.AddProductsToCart();
const Checkout = new checkout(page);
    await Checkout.checkoutproducts();

    const data1 = ExcelUtils.readExcelFile("Saucedemo.xlsx", "Sheet2");

  for (const user1 of data1) {
    const details = new Informations(page);
    await details.getProductInformation(user1);
}}
});