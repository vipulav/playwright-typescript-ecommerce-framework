import { Locator,Page,expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { logger } from "../utils/Logger";

export class CartPage extends BasePage
{
    readonly cartheadingText : Locator
    readonly continueShopping : Locator
    readonly emptyCartMessage : Locator
    readonly cartproductDetails : Locator
    readonly cartproductPrice : Locator
    readonly cartproductBuyNow : Locator
    readonly cartproductDelete : Locator
    readonly cartproductTitle : Locator
    readonly cartproductavailability : Locator
    readonly itemNumber : Locator
    readonly cartCheckOut : Locator
    readonly cartTotalPrice : Locator
    readonly cartSubTotalPrice : Locator



    constructor(page : Page)
    {
        super(page)
        this.cartheadingText = page.getByRole('heading',{name:'My Cart',exact:true});
        this.continueShopping = page.getByRole('button',{name:'Continue Shopping❯'});
        this.emptyCartMessage = page.getByRole('heading',{name:'No Products in Your Cart !',exact:true});
        this.cartproductDetails = page.locator('.infoWrap');
        this.cartproductPrice = this.cartproductDetails.locator('.prodTotal.cartSection');
        this.cartproductTitle = page.locator('.cartSection h3');
        this.cartproductBuyNow = this.cartproductDetails.locator('.btn-primary');
        this.cartproductavailability = this.cartproductDetails.locator('.stockStatus');
        this.itemNumber = this.cartproductDetails.locator('.itemNumber');
        this.cartproductDelete = this.cartproductDetails.locator('.btn-danger');
        this.cartCheckOut = page.locator('.totalRow .btn');
        this.cartTotalPrice = page.locator("//span[text()='Total']/following-sibling::span");
        this.cartSubTotalPrice = page.locator("//span[text()='Subtotal']/following-sibling::span");
    }

    async waituntilCartPageLoaded()
    {
        await this.verifytobeVisible(this.cartheadingText);
    }
    
    async clickBuyNowButton()
    {
        await this.click(this.cartproductBuyNow);
    }

    async clickCheckoutButton()
    {
       await this.click(this.cartCheckOut);
    }

    async verifyCheckOutButtonIsVisible()
    {
        await this.verifytobeVisible(this.cartCheckOut);
    }

    async getCartProductTitle()
    {
        
        await this.verifytobeVisible(this.cartproductTitle)
        return this.cartproductTitle.textContent();
    }

    async deleteCart()
    {
        await this.click(this.cartproductDelete);
    }

    




}