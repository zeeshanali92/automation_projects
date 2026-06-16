import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string) {
    await this.page.goto(url);
  }

  async clickElement(locator: Locator | string) {
    if (typeof locator === 'string') {
      await this.page.click(locator);
    } else {
      await locator.click();
    }
  }

  async fillField(locator: Locator | string, value: string) {
    if (typeof locator === 'string') {
      await this.page.fill(locator, value);
    } else {
      await locator.fill(value);
    }
  }

  async getElementText(locator: Locator | string): Promise<string> {
    if (typeof locator === 'string') {
      return (await this.page.textContent(locator))?.trim() || '';
    } else {
      return (await locator.textContent())?.trim() || '';
    }
  }
}
