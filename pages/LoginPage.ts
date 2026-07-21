//import { Page } from "@playwright/test";
import{Locator, Page, test} from '@playwright/test'
import { BasePage } from "./BasePage";




export class LoginPage extends BasePage{            
    //readonly page : Page
    readonly loginTextfield : Locator;
    readonly loginPasswordTextField : Locator;
    readonly loginSubmitButton : Locator;
    readonly loginForgetPassword : Locator;
    readonly loginRegisterHere : Locator;
    readonly loginRegister: Locator;
    readonly loginBlinkerText : Locator;
    readonly blankEmailToast : Locator;
    readonly blankPasswordToast : Locator;
    readonly invalidcredToastMessage : Locator
    readonly loginTitle : Locator


    constructor(page:Page)
    {
        super(page)
        this.loginTextfield = page.locator('#userEmail');
        this.loginPasswordTextField = page.getByPlaceholder('enter your passsword');
        this.loginSubmitButton = page.locator('#login');
        this.loginForgetPassword = page.getByText('Forgot password?');
        this.loginRegisterHere = page.locator('.text-reset');
        this.loginRegister = page.locator('.banner .btn1');
        this.loginBlinkerText = page.locator('.login-section-wrapper .blink_me');
        this.blankEmailToast = page.locator("//div[text()='*Email is required']");
        this.blankPasswordToast = page.locator("//div[text()='*Password is required']");
        this.invalidcredToastMessage = page.getByRole('alert', { name: 'Incorrect email or password.' });
        this.loginTitle = page.locator("h1.login-title");
    }


   
   

   async openPage()
   {
    await this.navigateTo('/client')
   }

   async loginwithvalidCreds(email: string, password: string):Promise<void>
   {
    await this.verifytobeVisible(this.loginTextfield)
    await this.fill(this.loginTextfield,email);
    await this.fill(this.loginPasswordTextField,password);
    await this.click(this.loginSubmitButton);
   }

   async loginwithInValidPass():Promise<void>
   {
    await this.verifytobeVisible(this.loginTextfield)
    await this.fill(this.loginTextfield,process.env.USER_EMAIL_1!);
    await this.fill(this.loginPasswordTextField,'Test1233');
    await this.click(this.loginSubmitButton);
   }

   async incorrectCredsToast()
   {
    await this.verifytobeVisible(this.invalidcredToastMessage)
     return this.invalidcredToastMessage.textContent();
   }

   async blankUsernameToast()
   {
        await this.verifytobeVisible(this.blankEmailToast)
        return this.blankEmailToast.textContent();
   }

   async blankPassToast()
   {
        await this.verifytobeVisible(this.blankPasswordToast)
        return this.blankPasswordToast.textContent();
   }

   async clickLoginButtonWithBlankCreds()
   {
     await this.click(this.loginSubmitButton);
   }

   async verifyLoginPageDisplayed()
   {
    await this.verifytobeVisible(this.loginTitle);
   }




}