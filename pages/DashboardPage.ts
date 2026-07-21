import { Locator,Page,expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { RandomNumberGenerator } from "../helper/RandomNumberGenerator";
import { logger } from "../utils/Logger";

export class DashboardPage extends BasePage
{
    readonly productCard : Locator
    readonly productTitle : Locator
    readonly productPrice : Locator
    readonly productView : Locator
    readonly productAddToCart : Locator
    readonly searchProduct : Locator
    readonly minPriceRange : Locator
    readonly maxPriceRange : Locator
    readonly productImage : Locator
    readonly addToCartSuccessMessage : Locator
    readonly randomnum : RandomNumberGenerator


    constructor(page : Page)
    {
        super(page)
        this.randomnum = new RandomNumberGenerator();
        this.productCard = page.locator(".container .row .ng-star-inserted");
        this.productTitle = this.productCard.locator('h5');
        this.productImage = this.productCard.locator('img[src]');
        this.productPrice = this.productCard.locator('.text-muted');
        this.productView = this.productCard.locator(".btn.w-40");
        
        this.productAddToCart = this.productCard.locator(".btn.w-10");
        this.searchProduct = page.getByPlaceholder('search');
        this.minPriceRange = page.getByPlaceholder('Min Price');
        this.maxPriceRange = page.getByPlaceholder('Max Price');
        this.addToCartSuccessMessage = page.getByRole('alert', { name: 'Product Added To Cart' });
    }

    async waituntilDashboardPageLoaded()
    {
        await this.verifytobeVisible(this.productCard.first());
    }

    async selectRandomProduct()
    {
       const  productcount = await this.productCard.count();
       const randomIndex = this.randomnum.RandomNumber(productcount);
       const SelectedProductCard = this.productCard.nth(randomIndex);
       const SelectedProductTitle =await  this.productTitle.nth(randomIndex).textContent();
       
       const SelectedProductPrice = await this.productPrice.nth(randomIndex).textContent();
       
       const SelectedProductCartButton = await this.productAddToCart.nth(randomIndex).click();
       return{
            SelectedProductTitle,
            SelectedProductPrice
       };
    }
    
    async selectFirstProduct()
    {
       await this.click(this.productAddToCart.first());
    }

    async selectLastProduct()
    {
        await this.click(this.productAddToCart.last());
    }

    async verifyAllProductsDetailsAreVisible()
    {
        const productCount = await this.productCard.count();

        for(let i=0 ;i<productCount;i++)
        {
           await this.verifytobeVisible(this.productCard.nth(i));
           await this.verifytobeVisible(this.productImage.nth(i));
           await this.verifytobeVisible(this.productTitle.nth(i));
           await this.verifytobeVisible(this.productPrice.nth(i));
           await this.verifytobeVisible(this.productAddToCart.nth(i));
          
        }
    }

    async verifyAddToCartMessageVisible()
    {
        
        await this.verifytobeVisible(this.addToCartSuccessMessage);
    }

    async gettextofFirstProductTitle()
    {
        await this.verifytobeVisible(this.productTitle.first())
        return this.productTitle.first().textContent();
    }







} 