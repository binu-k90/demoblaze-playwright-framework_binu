import { test as base , expect} from '@playwright/test';
import { UserFactory } from '../utils/userFactory';
import { SignUpPage } from '../pages/SignUpPage';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { PlaceOrderPage } from '../pages/PlaceOrderPage';
import { CartPage } from '../pages/CartPage';

type User = {
  username: string;
  password: string;
};

export const test = base.extend<{
  registeredUser: User;
  signUpPage : SignUpPage;
  loginPage : LoginPage;
  homePage : HomePage;
  productPage: ProductPage;
  loggedInUser: User;
  cartPage : CartPage;
  placeOrderPage: PlaceOrderPage;}>({

  homePage: async ({ page }, use) => {
  await use(new HomePage(page));
  },

  signUpPage: async({page},use) => {
    await use(new SignUpPage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registeredUser: async ({ page, signUpPage }, use) => {

    const user = UserFactory.createUser();

    page.once('dialog', async dialog => {
    expect(dialog.message()).toBe('Sign up successful.');
    await dialog.accept();
  });


    await signUpPage.openSignUpModal();
    await signUpPage.fillSignUp(user.username, user.password);
    await signUpPage.clickSignUp();

    await use(user);
  },

  loggedInUser: async ({page, registeredUser, loginPage},use) => {
    await loginPage.login(registeredUser.username, registeredUser.password);
    await use(registeredUser);
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  placeOrderPage: async ({ page }, use) => {
    await use(new PlaceOrderPage(page));
  }


});

export { expect } from '@playwright/test';