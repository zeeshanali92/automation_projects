import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly registerLink: Locator;
  readonly loginLink: Locator;
  readonly cartLink: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.registerLink = page.locator('.ico-register');
    this.loginLink = page.locator('.ico-login');
    this.cartLink = page.locator('#topcartlink');
    this.searchInput = page.locator('#small-searchterms');
    this.searchButton = page.locator('input.search-box-button');
  }

  async clickRegister() {
    await this.clickElement(this.registerLink);
  }

  async clickLogin() {
    await this.clickElement(this.loginLink);
  }

  async clickCart() {
    await this.clickElement(this.cartLink);
  }

  async searchProduct(keyword: string) {
    await this.fillField(this.searchInput, keyword);
    await this.clickElement(this.searchButton);
  }
}
