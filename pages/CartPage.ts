import { BasePage } from "./BasePage";
import { Page, Locator } from "@playwright/test";

export class CartPage extends BasePage {
    placeOrderButton: Locator;

    constructor(page: Page) {
        super(page);
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
      
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }   


}