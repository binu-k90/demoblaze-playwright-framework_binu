
import { expect, test } from '../fixtures/test';
import { urls } from "../config/urls";
import { UserFactory } from '../utils/userFactory';


test.beforeEach(async ({ page }) => {
  await page.goto(urls.baseUrl);
});

test('Sign up to the application', async ({ registeredUser}) => {
  
})

test('Fill Sign Up Details and Close', async ({ page,signUpPage }) => {
  
  const user = UserFactory.createUser();
  await signUpPage.openSignUpModal();
  await signUpPage.fillSignUp(user.username,user.password);
  await signUpPage.clickClose()
 // expect(signUpPage.signUpLink).toBeVisible()
  expect(page).toHaveURL(urls.baseUrl)
})