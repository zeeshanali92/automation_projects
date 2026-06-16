import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.quantityInput = page.locator('.qty-input');
    this.addToCartButton = page.locator('.add-to-cart-button');
  }

  async addToCart(quantity?: string) {
    if (quantity) {
      await this.fillField(this.quantityInput, quantity);
    }
    await this.clickElement(this.addToCartButton);
  }
}
