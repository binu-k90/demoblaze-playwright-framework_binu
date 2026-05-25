import {Locator, Page} from '@playwright/test'
import { BasePage } from './BasePage';

export class SignUpPage extends BasePage{

    signUpLink : Locator;
    userName : Locator;
    password : Locator;
    signUpBtn : Locator;
    closeBtn : Locator; 

    constructor(page: Page) {
        super(page)
        this.signUpLink = page.locator('#signin2');
        this.userName = page.locator('#sign-username');
        this.password = page.locator('#sign-password')
        this.signUpBtn = page.getByRole('button', { name: 'Sign up' });
        this.closeBtn = page.locator("//button[text()='Sign up']/preceding-sibling::button[text()='Close']");
    }

     async openSignUpModal() {
    await this.signUpLink.click();
    }

    async fillSignUp(username :string , password : string){
        await this.userName.fill(username)
        await this.password.fill(password)     
    }

    async clickSignUp(){
        await this.signUpBtn.click()
    }
    
    async clickClose(){
        await this.closeBtn.click()
    }

}