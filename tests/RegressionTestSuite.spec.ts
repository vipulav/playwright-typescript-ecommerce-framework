
import {test,expect} from '../fixtures/BaseFixtures';


test.afterEach(async({page})=>
{
    await page.close();
})

test('TC001 - Valid login redirects to dashboard @regression',async({authenticatedUser,dashboardPage,cartPage,checkoutPage,headerComponents,confirmationPage})=>
{
    //await loginPage.openPage();
    //await loginPage.loginwithvalidCreds();
    await dashboardPage.waituntilDashboardPageLoaded()
    await dashboardPage.selectRandomProduct();
    await headerComponents.gotoCart();
    await cartPage.waituntilCartPageLoaded();
    await cartPage.clickCheckoutButton();
    await checkoutPage.selectPaymentMethodAndEnterDetails();
    const getmessage = await confirmationPage.orderconfirmationMessage();
    console.log(getmessage);
    const OrderID = await confirmationPage.getOrderID();
    console.log(OrderID);
    await confirmationPage.openOrderHistory();
}
);

test('TC002 - Verify User Can Login With Valid Credentials @regression',async({authenticatedUser,dashboardPage})=>
{
   //await  loginPage.openPage();
   //await  loginPage.loginwithvalidCreds();
   await  dashboardPage.waituntilDashboardPageLoaded();
});

test('TC003 - Verify Error Message For Invalid Password @regression',async({loginPage})=>
{
    await loginPage.openPage();
    await  loginPage.loginwithInValidPass();
    const invalidPassToast = await loginPage.incorrectCredsToast();
    expect(invalidPassToast).toContain('Incorrect email or password.');
}
)

test('TC004 - Verify Login Fails With Empty Credentials @regression',async({loginPage})=>
{
    await loginPage.openPage()
    await loginPage.clickLoginButtonWithBlankCreds();
    const blankusername = await loginPage.blankUsernameToast();
    expect(blankusername).toContain('*Email is required');
    const blankpassword = await loginPage.blankPassToast();
    expect(blankpassword).toContain('*Password is required');
})

test('TC005 - Verify User Can Logout Successfully @regression',async({authenticatedUser,loginPage,dashboardPage,headerComponents})=>
{
    //await loginPage.openPage();
    //await loginPage.loginwithvalidCreds();
    await dashboardPage.waituntilDashboardPageLoaded();
    await headerComponents.clickSignout();
    await loginPage.verifyLoginPageDisplayed();
})

test('TC006 - Verify All Products Displayed On Dashboard @regression',async({authenticatedUser,dashboardPage})=>
{
    //await loginPage.openPage();
    //await loginPage.loginwithvalidCreds();
    await dashboardPage.waituntilDashboardPageLoaded();
    await dashboardPage.verifyAllProductsDetailsAreVisible();
});

test('TC007 - Verify user can add a single product to cart @regression',async({authenticatedUser,dashboardPage,headerComponents,cartPage})=>
{
    //await loginPage.openPage();
    //await loginPage.loginwithvalidCreds();
    await dashboardPage.waituntilDashboardPageLoaded();
    await dashboardPage.selectFirstProduct();
    const selectedProductTitle = 
        await dashboardPage.gettextofFirstProductTitle();
    await dashboardPage.verifyAddToCartMessageVisible();
    await headerComponents.gotoCart(); 
    await cartPage.waituntilCartPageLoaded(); 
    const cartProductTitle = 
        await cartPage.getCartProductTitle();
    expect(selectedProductTitle).toEqual(cartProductTitle);
    await cartPage.deleteCart();
});

test('TC008 - verify Added Product Displayed In Cart @regression',async({authenticatedUser,dashboardPage,headerComponents,cartPage,page})=>
{
    // loginPage.openPage();
    //await loginPage.loginwithvalidCreds();
    await dashboardPage.waituntilDashboardPageLoaded();
    const selectedProduct = await dashboardPage.selectRandomProduct();
    await dashboardPage.verifyAddToCartMessageVisible();
    await headerComponents.gotoCart();
    await cartPage.waituntilCartPageLoaded();
    expect(await cartPage.getCartProductTitle()).toContain(selectedProduct.SelectedProductTitle);
    await cartPage.verifyCheckOutButtonIsVisible();   
    await page.pause();
    await cartPage.deleteCart()
})


test('TC009 - Verify User Can Proceed To Checkout @regression',async({authenticatedUser,dashboardPage,headerComponents,cartPage,checkoutPage})=>
{
    //await loginPage.openPage()
    //await loginPage.loginwithvalidCreds()
    await dashboardPage.waituntilDashboardPageLoaded()
    await dashboardPage.selectRandomProduct();
    await headerComponents.gotoCart();
    await cartPage.waituntilCartPageLoaded()
    await cartPage.clickCheckoutButton();
    await checkoutPage.waituntilCheckOutPageLoaded();
    await checkoutPage.verifyCheckoutElementAreVisible();

});

test('TC010 - Verify Country Suggestion Dropdown Functionality @regression',async({authenticatedUser,dashboardPage,headerComponents,cartPage,checkoutPage})=>
{
    //await loginPage.openPage();
    //await loginPage.loginwithvalidCreds();
    await dashboardPage.waituntilDashboardPageLoaded();
    await dashboardPage.selectRandomProduct();
    await headerComponents.gotoCart();
    await cartPage.waituntilCartPageLoaded();
    await cartPage.clickCheckoutButton();
    await checkoutPage.waituntilCheckOutPageLoaded();
    await checkoutPage.enterCountryName();
    await checkoutPage.verifycountrysuggestionDropdownisVisible();
    await checkoutPage.selectCountryFromDropdown();
    await checkoutPage.verifySelectedCountryNameisDisplayedonTextbox(); 
});

test('TC011 - Verify User Can Select Country And PlaceOrder @regression',async({authenticatedUser,dashboardPage,cartPage,headerComponents,checkoutPage,confirmationPage})=>
{
    //await loginPage.openPage();
    //await loginPage.loginwithvalidCreds();
    await dashboardPage.waituntilDashboardPageLoaded();
    await dashboardPage.selectRandomProduct();
    await headerComponents.gotoCart();
    await cartPage.clickCheckoutButton();
    await checkoutPage.enterCountryName();
    await checkoutPage.selectCountryFromDropdown();
    await checkoutPage.verifyandclickPlaceOrderButton();
    await confirmationPage.orderconfirmationMessage();
});

test('TC012 - Verify Order Confirmation Details Displayed Correctly @regression',async({authenticatedUser,dashboardPage,headerComponents,cartPage,checkoutPage,confirmationPage})=>
{
    //await loginPage.openPage()
    //await loginPage.loginwithvalidCreds()
    await dashboardPage.waituntilDashboardPageLoaded()
    const dashboardProductDetails = await dashboardPage.selectRandomProduct()
    await headerComponents.gotoCart()
    await cartPage.clickCheckoutButton()
    await checkoutPage.waituntilCheckOutPageLoaded();
    await checkoutPage.enterCountryName();
    await checkoutPage.selectCountryFromDropdown();
    await checkoutPage.verifyandclickPlaceOrderButton();
    await confirmationPage.orderconfirmationMessage();
    const orderid = await confirmationPage.getOrderID();
    console.log(orderid);
    const productdetails = await confirmationPage.getproductTitleandPrice();
    expect(productdetails.confirmationPageProductPrice).toContain(dashboardProductDetails.SelectedProductPrice);
    expect(productdetails.confirmationPageProductTitle).toContain(dashboardProductDetails.SelectedProductTitle);
});

test('TC013 - verifyPlacedOrderAppearsInOrderHistory @regression',async({authenticatedUser,cartPage,dashboardPage,checkoutPage,headerComponents,confirmationPage,myorderPage})=>
{
    //await loginPage.openPage()
    //await loginPage.loginwithvalidCreds()
    await dashboardPage.waituntilDashboardPageLoaded()
    await dashboardPage.selectRandomProduct()
    await headerComponents.gotoCart()
    await cartPage.clickCheckoutButton()
    await checkoutPage.enterCountryName()
    await checkoutPage.selectCountryFromDropdown()
    await checkoutPage.verifyandclickPlaceOrderButton()
    const confirmationOrderID = await confirmationPage.getOrderID()
    await confirmationPage.openOrderHistory();  
})






