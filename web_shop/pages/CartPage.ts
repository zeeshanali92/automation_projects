import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartTable: Locator;
  readonly cartItemRows: Locator;
  readonly productNames: Locator;
  readonly subtotalPrice: Locator;
  readonly totalPrice: Locator;

  constructor(page: Page) {
    super(page);
    this.cartTable = page.locator('table.cart');
    this.cartItemRows = page.locator('tr.cart-item-row');
    this.productNames = page.locator('.cart-item-row a.product-name');
    this.subtotalPrice = page.locator('.cart-total tr:has-text("Sub-Total:") .product-price');
    this.totalPrice = page.locator('.cart-total .order-total');
  }

  async getCartItemsCount(): Promise<number> {
    return await this.cartItemRows.count();
  }

  async getProductNamesInCart(): Promise<string[]> {
    const count = await this.productNames.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      names.push(await this.getElementText(this.productNames.nth(i)));
    }
    return names;
  }

  async getSubtotal(): Promise<string> {
    return await this.getElementText(this.subtotalPrice);
  }

  async getTotal(): Promise<string> {
    return await this.getElementText(this.totalPrice);
  }
}
