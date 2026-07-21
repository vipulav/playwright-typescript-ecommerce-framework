import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HeaderComponents extends BasePage
{
    readonly appicon : Locator
    readonly blinkingText : Locator
    readonly home : Locator
    readonly myorders : Locator
    readonly cart : Locator
    readonly signout : Locator


    constructor(page : Page)
    {
        super(page)
        this.appicon = page.locator("[routerlink='/dashboard']");
        this.blinkingText = page.getByRole('link',{name:'Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire'});
        this.home = page.locator("[routerlink='/dashboard/']");
        this.myorders = page.locator("[routerlink='/dashboard/myorders']");
        this.cart = page.locator("[routerlink='/dashboard/cart']");
        this.signout = page.getByRole('button',{name:'Sign Out'});
    }

    async gotoHome():Promise<void>
    {
       await this.click(this.home);
    }

    async gotoMyOrder():Promise<void>
    {
       await this.click(this.myorders);
    }

    async gotoCart():Promise<void>
    {
       await this.click(this.cart);
    }

    async clickSignout():Promise<void>
    {
       await this.click(this.signout)
    }

    async clickBlinkingText():Promise<void>
    {
       await this.click(this.blinkingText);
    }

    async clickappIcon()
    {
       await this.click(this.appicon)
    }

}