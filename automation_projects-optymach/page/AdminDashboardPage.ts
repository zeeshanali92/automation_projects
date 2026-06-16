import { Page } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async assertDashboardHeader() {
    await this.page.waitForSelector('h6');
    const header = await this.page.locator('h6').innerText();
    if (!header.includes('Dashboard')) {
      throw new Error('Dashboard not loaded!');
    }
  }

  async logout() {
    await this.page.locator('.oxd-userdropdown-name').click();
    await this.page.getByText('Logout').click();
  }
}
