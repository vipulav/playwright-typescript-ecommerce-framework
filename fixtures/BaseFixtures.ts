import { test as base,expect } from '@playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { CartPage } from '../pages/CartPage';
import { CheckOutPage } from '../pages/CheckOutPage';
import { DashboardPage } from '../pages/DashboardPage';
import { MyOrderPage } from '../pages/MyOrderPage';
import { HeaderComponents } from '../pages/HeaderComponents';
import { ConfirmationPage } from '../pages/ConfirmationPage';

const users = [
    {
        email: process.env.USER_EMAIL_1!,
        password: process.env.USER_PASSWORD_1!
    },
    {
        email: process.env.USER_EMAIL_2!,
        password: process.env.USER_PASSWORD_2!
    },
    {
        email: process.env.USER_EMAIL_3!,
        password: process.env.USER_PASSWORD_3!
    },
    {
        email: process.env.USER_EMAIL_4!,
        password: process.env.USER_PASSWORD_4!
    },
];


type MyFixtures = {
    loginPage : LoginPage,
    cartPage : CartPage,
    checkoutPage : CheckOutPage,
    dashboardPage : DashboardPage,
    myorderPage : MyOrderPage,
    headerComponents : HeaderComponents,
    confirmationPage : ConfirmationPage,
    currentUser: {
        email: string,
        password: string
    },

    authenticatedUser: void

}

export const test = base.extend<MyFixtures>(
{
     currentUser: async ({}, use, testInfo) => {

        const user = users[testInfo.parallelIndex];

        if(!user)
        {
            throw new Error(
                `No user available for worker ${testInfo.parallelIndex}`
            );
        }

        await use(user);
    },

    authenticatedUser: async ({
        loginPage,
        currentUser
    }, use) => {


        await loginPage.openPage();


        await loginPage.loginwithvalidCreds(
            currentUser.email,
            currentUser.password
        );


        await use();

    },


    loginPage : async ({page},use)=>{
        const loginPage = new LoginPage(page);
        await use(loginPage)
    },
    cartPage : async ({page},use)=>{
        const cartPage = new CartPage(page);
        await use(cartPage)
    },
    checkoutPage : async ({page},use)=>{
        const checkoutPage = new CheckOutPage(page);
        await use(checkoutPage)
    },
    headerComponents : async ({page},use)=>{
        const headerComponents = new HeaderComponents(page);
        await use(headerComponents)
    },
    myorderPage : async ({page},use)=>{
        const myorderPage = new MyOrderPage(page);
        await use(myorderPage)
    },
    dashboardPage : async ({page},use)=>{
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage)
    },
    confirmationPage : async ({page},use)=>{
        const confirmationPage = new ConfirmationPage(page);
        await use(confirmationPage)
    }



}
);

export {expect} 
