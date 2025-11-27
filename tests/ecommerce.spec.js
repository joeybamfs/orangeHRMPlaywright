import { test, expect } from '@playwright/test';
import { VisitPage } from '../pages/visitPage';
import { AddToBasket } from '../pages/addToBasket';
import { Checkout } from '../pages/checkout';


test('Ecommerce flow test', async ({ page }) => {
    const visitPage = new VisitPage(page);
    const addToBasket = new AddToBasket(page);
    const checkout = new Checkout(page);

    //Visit the website
    await visitPage.visit();
    await expect(page).toHaveURL('/');  
    
    //Verify the buttons text before adding to basket
    await addToBasket.verifyButtonTextBeforeAdding(0);
    await addToBasket.verifyButtonTextBeforeAdding(1);

    //Add first and second items to the basket
    await addToBasket.addItemToBasket(0);
    await addToBasket.addItemToBasket(1);

    //Verify the buttons text after adding to basket
    await addToBasket.verifyButtonTextAfterAdding(0);
    await addToBasket.verifyButtonTextAfterAdding(1);

    //Click on the checkout link
    await checkout.clickCheckoutLink();

    //Verify that the Checkout page has been loaded
    await checkout.verifyCheckoutPage();

    //Verify the total price is correct
    await checkout.verifyTotalPrice();

    await page.pause();
});