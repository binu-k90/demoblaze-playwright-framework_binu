import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HomePage } from './HomePage';

export class LoginPage extends BasePage {
  loginLink: Locator;
  userName: Locator;
  password: Locator;
  loginBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.loginLink = page.locator('#login2');
    this.userName = page.locator('#loginusername');
    this.password = page.locator('#loginpassword');
    this.loginBtn = page.locator("//div[@id='logInModal']//button[text()='Log in']");
  }

  async openLogin() {
    await this.loginLink.click();
  }

  async login(username: string, password: string) {
    await this.openLogin();
    await this.userName.fill(username);
    await this.password.fill(password);
    await expect(this.loginBtn).toBeVisible();
    await expect(this.loginBtn).toBeEnabled();
    await this.loginBtn.click();
    return new HomePage(this.page);
  }
}