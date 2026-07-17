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


    }


   
   async loginstart()
   {
    await this.fill(this.loginTextfield,process.env.USER_EMAIL!);
    await this.fill(this.loginPasswordTextField,process.env.USER_PASSWORD!);
    await this.page.route('https://rahulshettyacademy.com/api/ecom/product/get-all-products',async route =>
    {
        const tag =
        { "data": [
        
    ],"message": "All Products fetched Successfully"}
    await route.fulfill({body: JSON.stringify(tag)})


    });
    await this.click(this.loginSubmitButton);
    await this.verifytobeVisible(this.page.locator("[routerlink='/dashboard/']"));

   }


}