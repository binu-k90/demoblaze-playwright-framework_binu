import { expect, test } from '../fixtures/test';
import { urls } from "../config/urls";

test.beforeEach(async ({ homePage }) => {
  await homePage.goto(urls.baseUrl);
});

test('Select a random product from the home page and add it to the cart', async ({loggedInUser,homePage,productPage }) => {
 
    await homePage.selectRandomProduct();
    productPage.acceptAlert('Product added.');
    await productPage.addToCart();
     
})

