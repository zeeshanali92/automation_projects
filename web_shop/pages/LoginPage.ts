import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#Email');
    this.passwordInput = page.locator('#Password');
    this.loginButton = page.locator('.login-button');
  }

  async login(email: string, pass: string) {
    await this.fillField(this.emailInput, email);
    await this.fillField(this.passwordInput, pass);
    await this.clickElement(this.loginButton);
  }
}
