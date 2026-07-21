import { Locator, Page, expect} from '@playwright/test';
import { RandomNumberGenerator } from '../helper/RandomNumberGenerator';

export class BasePage {
    readonly page: Page

    constructor(page:Page){
        this.page = page;  

    }
    async click(locator:Locator):Promise<void>
    {
        await expect(locator).toBeVisible();
        await locator.click();
    }

    async verifytobeVisible(locator: Locator):Promise<void>
    {
        await expect(locator).toBeVisible();
    }

    async navigateTo(url:string):Promise<void>
    {
        await this.page.goto(url);
    }

    async fill(locator: Locator,value: string):Promise<void>
    {
        await locator.pressSequentially(value);
    }


}