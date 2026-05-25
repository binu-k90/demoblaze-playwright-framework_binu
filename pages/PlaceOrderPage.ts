import { BasePage } from "./BasePage";
import { Page, Locator } from "@playwright/test";

export class PlaceOrderPage extends BasePage {
    nameInput: Locator;
    countryInput: Locator;
    cityInput: Locator;
    creditCardInput: Locator
    monthInput: Locator;
    yearInput: Locator;
    purchaseButton: Locator;
    purchaseSuccessMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.nameInput = page.locator('#name');
        this.countryInput = page.locator('#country');
        this.cityInput = page.locator('#city');
        this.creditCardInput = page.locator('#card');
        this.monthInput = page.locator('#month');
        this.yearInput = page.locator('#year');
        this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
        this.purchaseSuccessMessage = page.locator('.sweet-alert');
    }

    async fillOrderForm(name: string, country: string, city: string, creditCard: string, month: string, year: string) {
        await this.nameInput.fill(name);
        await this.countryInput.fill(country);
        await this.cityInput.fill(city);
        await this.creditCardInput.fill(creditCard);
        await this.monthInput.fill(month);
        await this.yearInput.fill(year);
    }

    async placeOrder() {
        await this.purchaseButton.click();
    }

    async getPurchaseSuccessMessage() {
        return await this.purchaseSuccessMessage.textContent();
    }

}