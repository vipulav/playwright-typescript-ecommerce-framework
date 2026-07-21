import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { logger } from "../utils/Logger";

export class CheckOutPage extends BasePage
{
    readonly creditcardTextbox : Locator
    readonly expiryMonth : Locator
    readonly expiryYear : Locator
    readonly cvvCode : Locator
    readonly nameonCard : Locator
    readonly applyCouponText : Locator
    readonly appliedCouponToast : Locator
    readonly applyCouponButton : Locator
    readonly emailField : Locator
    readonly selectCountryTextBox : Locator
    readonly selectCountrySearchResults : Locator
    readonly PlaceOrder : Locator
    readonly checkoutPageTitle : Locator


    constructor(page : Page)
    {
        super (page)
        this.checkoutPageTitle = page.locator("//div[text()=' Payment Method ']");
        this.creditcardTextbox = page.locator("//div[text()='Credit Card Number ']/following-sibling::input");
        this.expiryMonth = page.locator("//div[text()='Expiry Date ']/following-sibling::select[1]");
        this.expiryYear = page.locator("//div[text()='Expiry Date ']/following-sibling::select[2]");
        this.cvvCode = page.locator("//div[text()='CVV Code ']/following-sibling::input")
        this.nameonCard = page.locator("//div[text()='Name on Card ']/following-sibling::input");
        this.applyCouponText = page.locator("//div[text()='Apply Coupon ']/following-sibling::input");4
        this.appliedCouponToast = page.locator("//p[text()='* Coupon Applied']");
        this.applyCouponButton = page.locator("//button[text()='Apply Coupon']");
        this.emailField = page.locator(".user__name.mt-5 input[type='text']");
        this.selectCountryTextBox = page.getByPlaceholder('Select Country');
        this.selectCountrySearchResults = page.locator("section.ta-results button");
        this.PlaceOrder = page.locator("//a[text()='Place Order ']");
    }

    async waituntilCheckOutPageLoaded()
    {
        await this.verifytobeVisible(this.checkoutPageTitle);
    }

    async selectPaymentMethodAndEnterDetails()
    {
        await this.expiryMonth.selectOption('08');
        await this.expiryYear.selectOption('27');
        await this.fill(this.cvvCode,'123');
        await this.fill(this.nameonCard,'Automation Tester')
        await this.fill(this.applyCouponText,'rahulshettyacademy')
        await this.selectCountryTextBox.pressSequentially('ind')
        await this.verifytobeVisible(this.selectCountrySearchResults.first());
        await this.click(this.selectCountrySearchResults.nth(1));
        await this.verifytobeVisible(this.PlaceOrder);
        await this.click(this.PlaceOrder);
    }

    async verifyCheckoutElementAreVisible()
    {
        await this.verifytobeVisible(this.creditcardTextbox)
        await this.verifytobeVisible(this.expiryMonth);
        await this.verifytobeVisible(this.expiryYear);
        await this.verifytobeVisible(this.cvvCode);
        await this.verifytobeVisible(this.applyCouponText);
        await this.verifytobeVisible(this.emailField);
        await this.verifytobeVisible(this.selectCountryTextBox);
    }

    async enterCountryName()
    {
        await this.selectCountryTextBox.pressSequentially('ind');
    }

    async verifycountrysuggestionDropdownisVisible()
    {
        await this.verifytobeVisible(this.selectCountrySearchResults.nth(1))
    }

    async selectCountryFromDropdown()
    {
       await  this.click(this.selectCountrySearchResults.nth(1));
    }

    async verifySelectedCountryNameisDisplayedonTextbox()
    {
        await this.verifytobeVisible(this.selectCountryTextBox)
        const countrynameonTextbox = await this.selectCountryTextBox.inputValue();
        expect(countrynameonTextbox).toBe('India');
    }

    async verifyandclickPlaceOrderButton()
    {
        await this.verifytobeVisible(this.PlaceOrder);
        await this.click(this.PlaceOrder);
    }
    
}