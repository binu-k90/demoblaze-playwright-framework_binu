import { BasePage } from './BasePage';
import { Page, Locator } from '@playwright/test';

export class ProductPage extends BasePage {
    addToCartButton: Locator;

    constructor(page: Page) {
        
        super(page);
        this.addToCartButton = page.getByText('Add to cart')
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

}