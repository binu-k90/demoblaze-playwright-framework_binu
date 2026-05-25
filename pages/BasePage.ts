import { Page , expect } from '@playwright/test';


export class BasePage {
  constructor(protected page: Page) {

  }

  async goto(url:string) {
    await this.page.goto(url)
  }

   async acceptAlert(expectedMessage: string) {
    this.page.once('dialog', async dialog => {
    expect(dialog.message()).toBe(expectedMessage);
    await dialog.accept();
    })
  }
}