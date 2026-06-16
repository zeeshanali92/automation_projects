import { test, expect } from '@playwright/test';

test.describe('Signup Flow Validation - UI Navigation (Virtual PRD)', () => {
  const baseUrl = process.env.BASE_URL as string;
  const startUrl = process.env.START_URL as string;

  test.beforeEach(async ({ page }) => {
    // Bypass privacy cookie popups automatically by setting local storage before page loads
    await page.addInitScript(() => {
      window.localStorage.setItem('kidstales_cookie_consent', new Date().toISOString());
      window.localStorage.setItem('kidstales_cookie_preferences', JSON.stringify({
        necessary: true,
        analytics: true,
        marketing: true,
        functional: true,
      }));
    });
    // 1. Start at the Homepage as a real user would
    await page.goto(startUrl);
  });

  test('SU-M01: Successful sign up via Homepage Modal [Positive Flow]', async ({ page }) => {
    const uniqueEmail = `qa-test+${Date.now()}@yopmail.com`;

    // 2. Open the Sign Up Modal from the Navbar
    await page.getByRole('button', { name: 'Get Started Free' }).first().click();

    // Verify Modal is open by checking for its heading
    await expect(page.getByRole('heading', { name: 'Almost there!' })).toBeVisible();

    // 3. Expand the email registration section
    // await page.getByRole('button', { name: 'Continue with email' }).click();

    // 4. Fill Valid Inputs
    await page.locator('#modal-email').fill(uniqueEmail);
    await page.locator('#modal-password').fill('#@StrongPass');

    // 5. Submit
    const submitBtn = page.getByRole('button', { name: 'Create Account' });
    await submitBtn.click();

    // 6. Verify System Behaviors (Loading State -> Redirect)
    // The modal changes the button text to 'Creating account...'
    // await expect(submitBtn).toBeDisabled();
    // await expect(submitBtn).toContainText('Creating account', { ignoreCase: true });
 
    // The modal routes to /onboarding, which instantly checks profile status
    // and automatically redirects the user to /dashboard/children/new
    await expect(page).toHaveURL(/.*\/dashboard\/children\/new/, { timeout: 10000 });
  });

  test('SU-M02: Prevent sign up with too short password [Negative Flow]', async ({ page }) => {
    await page.getByRole('button', { name: 'Get Started Free' }).first().click();
    // await page.getByRole('button', { name: 'Continue with email' }).click();

    await page.locator('#modal-email').fill(`short-pass+${Date.now()}@example.com`);
    
    // Fill a password shorter than the minLength=6 required by the UI
    await page.locator('#modal-password').fill('12345');

    const submitBtn = page.getByRole('button', { name: 'Create Account' });
    await submitBtn.click();

    // Because the input has minLength=6, standard HTML5 validation will block form submission
    // We expect the button to NOT flip to the loading state and stay enabled
    await expect(submitBtn).not.toContainText('Creating account', { ignoreCase: true });
    
    // Ensure we do not route away from the homepage/modal
    await expect(page).not.toHaveURL(/.*\/onboarding/);
  });
  test('SU-M04: Prevent sign up with already registered email [Negative Flow]', async ({ page }) => {
    // 2. Open the Sign Up Modal from the Navbar
    await page.getByRole('button', { name: 'Get Started Free' }).first().click();

    // 4. Fill an ALREADY REGISTERED email
    await page.locator('#modal-email').fill(process.env.TEST_USER_EMAIL as string);
    await page.locator('#modal-password').fill('#@StrongPass');

    const submitBtn = page.getByRole('button', { name: 'Create Account' });
    const errorToast = page.getByText(/already registered|user exists/i);

    // Wait for the error toast concurrently with the click
    await Promise.all([
      expect(errorToast).toBeVisible({ timeout: 15000 }),
      submitBtn.click()
    ]);

    // Ensure we do not route away
    await expect(page).not.toHaveURL(/.*\/onboarding/);
    await expect(page).not.toHaveURL(/.*\/dashboard/);
  });
});
