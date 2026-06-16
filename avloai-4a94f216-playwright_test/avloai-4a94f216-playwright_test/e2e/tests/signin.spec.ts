import { test, expect } from '@playwright/test';

test.describe('Login Flow Validation - UI Navigation (Virtual PRD)', () => {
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
    console.log(baseUrl);
  });

  test('SI-M01: Successful sign in via Homepage Modal [Positive Flow]', async ({ page }) => {
    // 2. Open the Sign In Modal from the Navbar
    // Target the specific desktop nav button (hidden md:flex container)
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();

    // Verify Modal is open by checking for its heading
    await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();

    // // 3. Expand the email login section
    // await page.getByRole('button', { name: 'Continue with email' }).click();

    // 4. Fill Valid Inputs
    await page.locator('#signin-email').fill(process.env.TEST_USER_EMAIL as string);
    await page.locator('#signin-password').fill(process.env.TEST_USER_PASSWORD as string);

    // 5. Submit 
    // Target the actual submit button inside the dialog explicitly
    const submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true });
    await submitBtn.click();

    // The modal routes directly to /dashboard upon successful login
    await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 10000 });
  });

  test('SI-M02: Prevent sign in with incorrect password [Negative Flow]', async ({ page }) => {
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();
    // await page.getByRole('button', { name: 'Continue with email' }).click();

    // Provide a valid email but a knowingly WRONG password
    await page.locator('#signin-email').fill(process.env.TEST_USER_EMAIL as string);
    await page.locator('#signin-password').fill('WrongPassword123!');

    const submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true });
    const errorToast = page.getByText(/invalid login credential/i);

    // Wait for the toast to become visible concurrently with the button click 
    // to avoid missing it if it disappears quickly
    await Promise.all([
      expect(errorToast).toBeVisible({ timeout: 15000 }),
      submitBtn.click()
    ]);

    // Ensure we do NOT route away from the homepage modal
    // Increase timeout to allow the cookie popup handler to finish if it triggers here
    await expect(page).not.toHaveURL(/.*\/dashboard/, { timeout: 15000 });

  });

  test('SI-M03: Prevent sign in with invalid email format [Negative Flow]', async ({ page }) => {
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();
    // await page.getByRole('button', { name: 'Continue with email' }).click();

    // Provide an invalid email string (missing @)
    await page.locator('#signin-email').fill('invalidemailformat');
    await page.locator('#signin-password').fill('SomePassword123');

    const submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true });
    await submitBtn.click();

    // Standard HTML5 validation will block form submission
    // The button should never enter the "Signing in..." state
    await expect(submitBtn).not.toContainText('Signing in...', { ignoreCase: true });
    
    // Ensure we did not route away
    await expect(page).not.toHaveURL(/.*\/dashboard/);
  });

  test('SI-M04: Seamless switching between Login and Registration Modals [Edge Case]', async ({ page }) => {
    // Start at Sign In
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();
    await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();

    // Click the standard "Sign up" toggle link at the bottom of the modal
    const switchToSignUpBtn = page.getByRole('button', { name: 'Sign up' });
    
    if (await switchToSignUpBtn.isVisible()) {
        await switchToSignUpBtn.click();
    } else {
        // Fallback to link if it renders as an `a` tag instead of a button
        await page.getByRole('link', { name: 'Sign up' }).click();
    }

    // Verify the modal content hot-swaps to the Registration module
    await expect(page.getByRole('heading', { name: 'Almost there!' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Welcome back!' })).not.toBeVisible();
  });
});
