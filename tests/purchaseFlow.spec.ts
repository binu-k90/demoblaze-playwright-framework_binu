import { expect, test } from '../fixtures/test';
import { urls } from "../config/urls";

test.beforeEach(async ({ homePage }) => {
  await homePage.goto(urls.baseUrl);
})

test('Select a random product from the Mobile category,add it to the cart and complete the purchase', async ({loggedInUser,homePage,productPage,cartPage,placeOrderPage }) => {
    await homePage.selectCategory('phones');
    await homePage.selectRandomProduct();
    productPage.acceptAlert('Product added.');
    await productPage.addToCart();
    await homePage.gotoCart();
    await cartPage.placeOrder();
    await placeOrderPage.fillOrderForm('John Doe', 'USA', 'New York', '1234567890', '12', '2026');
    await placeOrderPage.placeOrder();
    const successMessage = await placeOrderPage.getPurchaseSuccessMessage();
    expect(successMessage).toContain('Thank you for your purchase!');
    expect(successMessage).toContain('Amount:');
    expect(successMessage).toContain('Card Number:');
    expect(successMessage).toContain('Name: John Doe'); 
})

test('Select a random product from the Monitor category,add it to the cart and verify the order details in the purchase confirmation', async ({loggedInUser,homePage,productPage,cartPage,placeOrderPage }) => {
    await homePage.selectCategory('monitors');
    const selectedProductName = await homePage.selectRandomProduct();
    await productPage.addToCart();
    await homePage.gotoCart();
    await cartPage.placeOrder();
    await placeOrderPage.fillOrderForm('Binu', 'USA', 'New York', '1234567890', '12', '2026');
    await placeOrderPage.placeOrder();
    const successMessage = await placeOrderPage.getPurchaseSuccessMessage();
    expect(successMessage).toContain('Thank you for your purchase!');
    expect(successMessage).toContain('Amount:');
    expect(successMessage).toContain('Card Number:');
    expect(successMessage).toContain('Name: Binu'); 
})
