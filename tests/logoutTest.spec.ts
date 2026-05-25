import { expect, test } from '../fixtures/test';
import { urls } from "../config/urls";

test.beforeEach(async ({ homePage }) => {
  await homePage.goto(urls.baseUrl);
})

test('Logout from the application', async ({ loggedInUser, homePage, loginPage }) => {
  await homePage.logout();
  expect(loginPage.loginLink).toBeVisible();
  expect(homePage.logoutLink).not.toBeVisible();
})