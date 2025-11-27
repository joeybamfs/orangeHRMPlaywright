import { expect } from '@playwright/test';
import { AddToBasket } from '../pages/addToBasket';

export class Checkout extends AddToBasket {
    constructor(page) {
        super(page);
    }  

    checkoutLink = () => {
        return this.page.getByRole('link', { name: 'Checkout' });
    }

    clickCheckoutLink = async () => {
        await this.checkoutLink().waitFor();
        await this.checkoutLink().click();
    }
    
    verifyCheckoutPage = async () => {
        await expect(this.page).toHaveURL('/basket');
    }

    verifyTotalPrice = async () => {
        const firstBasketItemPrice = this.page.locator('//div[contains(text(),"599")]');
        await firstBasketItemPrice.waitFor();

        const secondBasketItemPrice = this.page.locator(`//div[text()=499]`);
        secondBasketItemPrice.waitFor();

        const firstPrice = await firstBasketItemPrice.textContent();
        let basketPriceOne = parseInt(firstPrice, 10);
        console.log(basketPriceOne);
        
        const secondPrice = await secondBasketItemPrice.textContent();
        let basketPriceTwo = parseInt(secondPrice, 10);
        console.log(basketPriceTwo);
        
        this.totalPrice = basketPriceOne + basketPriceTwo;
        const totalPrice = this.totalPrice.toString();
        
        await expect(totalPrice).toEqual("1098");
    }
}