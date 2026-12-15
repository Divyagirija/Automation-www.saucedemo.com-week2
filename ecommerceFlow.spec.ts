import {expect, test} from '@playwright/test'
test("saucedemo webpage",async({page})=>{
    // Open SauceDemo.
await page.goto("https://www.saucedemo.com/");
    //  2. Enter username: standard_user.
await page.getByPlaceholder("Username").fill("standard_user");
// Enter password: secret_sauce.
await page.getByPlaceholder("Password").fill("secret_sauce")

//4. Click Login.
await page.getByRole("button",{name:"Login"}).click();
// Verify the page title is Swag Labs.
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
await expect(page).toHaveTitle("Swag Labs");
await page.locator("#item_4_title_link").click();
await expect(page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4");
await page.getByRole("button",{name:"Add to cart"}).click();
await page.locator(".shopping_cart_link").click();
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
await page.getByRole("button",{name:"Checkout"}).click();
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
await page.getByPlaceholder("First Name").fill("Divya");
await page.getByPlaceholder("Last Name").fill("Balamuralidharan");
await page.getByPlaceholder("Zip/Postal Code").fill("60001");
await page.locator(".submit-button").click();
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
await page.getByRole("button",{name:"Finish"}).click();
await page.getByRole("button",{name:"Back Home"}).click();


})