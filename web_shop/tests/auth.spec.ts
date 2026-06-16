import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Authentication Tests', () => {
  let uniqueEmail: string;
  const password = 'Password123';

  test.beforeEach(async ({ page }) => {
    uniqueEmail = `pom_user_${Date.now()}@example.com`;
    const homePage = new HomePage(page);
    await homePage.navigateTo('/');
  });

  test('should register a new user successfully', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);

    await homePage.clickRegister();
    await registerPage.registerUser('QA', 'Engineer', uniqueEmail, password);

    // Verify registration success message
    await expect(registerPage.successMessage).toBeVisible();
    await expect(registerPage.successMessage).toHaveText('Your registration completed');
    
    // Verify continue button is visible and active
    await expect(registerPage.continueButton).toBeVisible();
  });

  test('should login successfully with registered credentials', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const loginPage = new LoginPage(page);

    // First register the user so they exist
    await homePage.clickRegister();
    await registerPage.registerUser('QA', 'User', uniqueEmail, password);
    await expect(registerPage.successMessage).toBeVisible();

    // Log out first
    const logoutLink = page.locator('.ico-logout');
    await logoutLink.click();

    // Go to login page
    await homePage.clickLogin();
    await loginPage.login(uniqueEmail, password);

    // Verify successful login by checking for the Logout link
    await expect(logoutLink).toBeVisible();
  });
});
