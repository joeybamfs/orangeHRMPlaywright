import { expect } from '@playwright/test';
import { VisitPage } from './visitPage';

export class AddToBasket extends VisitPage {
    constructor(page) {
        super(page);
    }

    addToBasketButtons = () => {
        return this.page.locator('[data-qa="product-button"]');
    }

    verifyButtonTextBeforeAdding = async (itemNumber) => {
        await this.addToBasketButtons().nth(itemNumber).waitFor();
        await expect(this.addToBasketButtons().nth(itemNumber)).toHaveText('Add to Basket');
    }

    addItemToBasket = async (itemNumber) => {
        await this.addToBasketButtons().nth(itemNumber).waitFor();
        await this.addToBasketButtons().nth(itemNumber).click();
    }

    verifyButtonTextAfterAdding = async (itemNumber) => {
        await expect(this.addToBasketButtons().nth(itemNumber)).toHaveText('Remove from Basket');
    }
    
}