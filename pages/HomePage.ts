import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
    phoneCategory: Locator;
    monitorCategory: Locator;
    laptopCategory: Locator;
    productTitles: Locator;
    cart: Locator;
    logoutLink: Locator;
    
    constructor(page: Page) {
        super(page);
        this.phoneCategory = page.locator('a:has-text("Phones")');
        this.monitorCategory = page.locator('a:has-text("Monitors")');
        this.laptopCategory = page.locator('a:has-text("Laptops")');

         this.productTitles = page.locator('.hrefch');
         this.cart = page.locator('#cartur');
         this.logoutLink = page.locator('#logout2');
    }

    async selectCategory(category: string) {
        switch (category.toLowerCase()) {
            case 'phones':
                await this.phoneCategory.click();
                break;
            case 'monitors':
                await this.monitorCategory.click();
                break;
            case 'laptops':
                await this.laptopCategory.click();
                break;
        }
    }

    async selectRandomProduct() {
        const count = await this.productTitles.count();
        const randomIndex = Math.floor(Math.random() * count);
        const product = this.productTitles.nth(randomIndex)
        const productName =await product.textContent(); 
        await product.click();
         return productName;
    }

    async gotoCart() {
        await this.cart.click();
    }

    async logout() {
        await this.logoutLink.click();
    }

}