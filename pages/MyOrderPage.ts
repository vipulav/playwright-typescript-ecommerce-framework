import { Locator,expect,Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class MyOrderPage extends BasePage
{
    readonly orderheadingText : Locator
    readonly orderRow : Locator
    readonly orderView : Locator
    readonly orderDelete : Locator
    readonly gobacktoShop : Locator
    readonly gobacktoCart : Locator
    readonly orderLimitWarningMessage : Locator
    readonly orderid : Locator

    constructor(page : Page)
    {
        super (page)
        this.orderheadingText = page.getByRole('heading',{name:'Your Orders',exact:true});
        this.orderRow = page.locator('tbody .ng-star-inserted');
        this.orderid = this.orderRow.locator('th');
        this.orderView = this.orderRow.getByRole('button',{name:'View'});
        this.orderDelete = this.orderRow.getByRole('button',{name:'Delete'});
        this.gobacktoShop = page.getByRole('button',{name:'Go Back to Shop'});
        this.gobacktoCart = page.getByRole('button',{name:'Go Back to Cart'});
        this.orderLimitWarningMessage = page.locator("//div[contains(text(),'Will be more than 7')]");
    }

    
}