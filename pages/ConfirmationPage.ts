import { Locator,expect,Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { logger } from "../utils/Logger";

export class ConfirmationPage extends BasePage
{
    //readonly fetchedorderid : Any
    readonly orderSuccessMessage : Locator
    readonly orderhistoryPage : Locator
    readonly orderid : Locator
    fetchedorderid : string =''
    readonly confirmationPageProductTitleText : Locator
    readonly confirmationPageProductPriceText : Locator

    constructor(page : Page)
    {
        super (page)
        this.orderSuccessMessage = page.locator("td h1");
        this.orderhistoryPage = page.locator("//label[text()=' Orders History Page ']");
        this.orderid = page.locator(".em-spacer-1 label"); //use .last()
        this.confirmationPageProductTitleText = page.locator(".product-info-column.m-3 div.title");
        this.confirmationPageProductPriceText = page.locator(".line-item.product-info-column div.title");
    }

    async getOrderID():Promise<string>
    {
        await this.verifytobeVisible(this.orderid.last())
       const splitoid =  await this.orderid.last().textContent();
       return this.fetchedorderid = splitoid?.split("|")[1].trim()??"";
       //return fetchedorderid;    
    }

    async getproductTitleandPrice()
    {
        await this.verifytobeVisible(this.confirmationPageProductTitleText)
        const confirmationPageProductTitle = await this.confirmationPageProductTitleText.textContent();
        const confirmationPageProductPrice = await this.confirmationPageProductPriceText.last().textContent();
        return{
            confirmationPageProductPrice,
            confirmationPageProductTitle
        }
    }

    async orderconfirmationMessage()
    {
        
        await this.verifytobeVisible(this.orderSuccessMessage);
        const message =  await this.orderSuccessMessage.textContent();
        return message;
    }

    async openOrderHistory()
    {
        await this.click(this.orderhistoryPage)
    }
}