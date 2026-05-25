import { expect, test } from '../fixtures/test';
import { urls } from "../config/urls";

test.beforeEach(async ({ page }) => {
  await page.goto(urls.baseUrl);
});

test('Login to the application with valid credentials', async ({ page,registeredUser, loginPage }) => {

    await loginPage.login(registeredUser.username,registeredUser.password); 
    const welcomeUser = page.locator('#nameofuser');
    await expect(welcomeUser).toHaveText(`Welcome ${registeredUser.username}`);
})

test('Login with invalid credentials', async ({ page,loginPage }) => {  +
    page.once('dialog',async dialog => {
    expect(dialog.message()).toBe('User does not exist.') 
    await dialog.accept()
    })

    await loginPage.login('invalidUser123', 'invalidPass');
   
})  

test('Login with valid username and invalid password', async ({page, registeredUser, loginPage }) => {
    page.once('dialog',async dialog => {
    expect(dialog.message()).toBe('Wrong password.') 
    await dialog.accept()
    })

    await loginPage.login(registeredUser.username,'invalidPass');
    

})

test('Login with invalid username and valid password', async ({page, registeredUser, loginPage }) => {
    page.once('dialog',async dialog => {
    expect(dialog.message()).toBe('User does not exist.') 
    await dialog.accept()
    })
    
    await loginPage.login('invalidUser123', registeredUser.password);
    
})


