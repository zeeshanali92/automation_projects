import { test, expect } from '@playwright/test';

test.describe('Forgot Password Flow Validation (Virtual PRD)', () => {
  const baseUrl = process.env.BASE_URL as string;
  const startUrl = process.env.START_URL as string;

  test.beforeEach(async ({ page }) => {
    // Add global listener to dismiss privacy cookie popups automatically
    await page.addLocatorHandler(
      page.getByRole('button', { name: 'Accept All' }),
      async (handler) => {
        try {
          await handler.click({ timeout: 5000 });
          await expect(handler).toBeHidden({ timeout: 5000 });
        } catch (e) {
          // Silently fail if the popup cannot be clicked or doesn't hide
        }
      }
    );
    // Start at the Homepage as a real user would
    await page.goto(startUrl);
  });

  test('FP-M01: Successfully request a password reset link [Positive Flow]', async ({ page }) => {
    // 1. Open the Sign In Modal from the Desktop Navbar
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();

    // 2. Expand the email login section
    // await page.getByRole('button', { name: 'Continue with email' }).click();

    // 3. Click 'Forgot password?' link inside the Shadcn Modal
    const forgotPasswordLink = page.getByRole('dialog').getByRole('link', { name: 'Forgot password?' });
    await forgotPasswordLink.click();

    // 4. Verify we actually navigated to the Forgot Password page
    await expect(page).toHaveURL(/.*\/forgot-password/);
    await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();

    // 5. Fill a valid Email
    await page.getByLabel(/Email Address/i).fill(process.env.TEST_USER_EMAIL as string);

    // 6. Click 'Send Reset Link'
    const submitBtn = page.getByRole('button', { name: 'Send Reset Link' });
    await submitBtn.click();

    // 7. Verify System Behaviors (Loading State -> Success UI)
    await expect(submitBtn).toBeDisabled();
    await expect(submitBtn).toContainText('Sending...', { ignoreCase: true });

    // Wait for the Success Panel to appear
    await expect(page.getByRole('heading', { name: /Check Your Email!/i })).toBeVisible();
    await expect(page.getByText(process.env.TEST_USER_EMAIL as string)).toBeVisible();

    // Verify Toast appears
    const successToast = page.getByText('Password reset email sent!');
    await expect(successToast).toBeVisible();
  });

  test('FP-M02: Prevent submission with invalid email format [Negative Flow]', async ({ page }) => {
    // Navigate directly here to skip boilerplate for negative tests that only target form validation
    await page.goto(`${baseUrl}/forgot-password`);

    // Provide an invalid email string (missing @)
    await page.getByLabel(/Email Address/i).fill('invalidemailformat');

    const submitBtn = page.getByRole('button', { name: 'Send Reset Link' });
    await submitBtn.click();

    // Standard HTML5 validation will block form submission
    // The button should never enter the "Sending..." state
    await expect(submitBtn).not.toContainText('Sending...', { ignoreCase: true });
    
    // Ensure the Success UI never appears
    await expect(page.getByRole('heading', { name: /Check Your Email!/i })).not.toBeVisible();
  });

  test('FP-M03: Prevent submission with empty email field [Negative Flow]', async ({ page }) => {
    await page.goto(`${baseUrl}/forgot-password`);

    // Intentionally leave email input empty
    await page.getByLabel(/Email Address/i).fill('');

    const submitBtn = page.getByRole('button', { name: 'Send Reset Link' });
    await submitBtn.click();

    // The required attribute blocks form submission
    await expect(submitBtn).not.toContainText('Sending...', { ignoreCase: true });
    await expect(page.getByRole('heading', { name: /Check Your Email!/i })).not.toBeVisible();
  });

  test('FP-M04: "Send to a different email" reset mechanism [Edge Case]', async ({ page }) => {
    await page.goto(`${baseUrl}/forgot-password`);

    // Execute Positive Flow quickly
    await page.getByLabel(/Email Address/i).fill(process.env.TEST_USER_EMAIL as string);
    await page.getByRole('button', { name: 'Send Reset Link' }).click();

    // Wait for Success UI
    await expect(page.getByRole('heading', { name: /Check Your Email!/i })).toBeVisible();

    // Click 'Send to a different email'
    await page.getByRole('button', { name: 'Send to a different email' }).click();

    // Verify the UI swaps back to the input form
    await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
    await expect(page.getByLabel(/Email Address/i)).toBeVisible();
  });

  test('FP-M05: Return to Sign In navigation [Edge Case]', async ({ page }) => {
    await page.goto(`${baseUrl}/forgot-password`);

    // Click the back link
    await page.getByRole('link', { name: 'Back to Sign In' }).click();

    // Verify it routes out of the forgot-password flow and lands correctly on the sign-in page
    await expect(page).toHaveURL(/.*\/signin/);
    await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();
  });

  test('FP-M06: Full E2E Email Extraction & Password Reset via Yopmail [Mega E2E]', async ({ page, context }) => {
    // 1. Request reset link for zee@yopmail.com via our UI
    const yopmailAddress = 'zee@yopmail.com';

    // Start at Homepage -> Nav Desktop Button -> Modal -> Email Accordion -> Forgot Password Link
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();
    // await page.getByRole('button', { name: 'Continue with email' }).click();
    const forgotPasswordLink = page.getByRole('dialog').getByRole('link', { name: 'Forgot password?' });
    await forgotPasswordLink.click();

    // Navigate to Forgot Password page and submit
    await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
    await page.getByLabel(/Email Address/i).fill(yopmailAddress);
    await page.getByRole('button', { name: 'Send Reset Link' }).click();

    // Verify Request Sent
    await expect(page.getByRole('heading', { name: /Check Your Email!/i })).toBeVisible();
    const successToast = page.getByText('Password reset email sent!');
    await expect(successToast).toBeVisible();

    // Wait a brief moment to allow Supabase to dispatch the email
    await page.waitForTimeout(3000);

    // 2. Open a new browser context/tab for yopmail.com
    const yopmailPage = await context.newPage();
    await yopmailPage.goto('https://yopmail.com/en/');

    // 3. Enter zee and check the inbox
    await yopmailPage.locator('#login').fill('zee');
    await yopmailPage.locator('button.md[title="Check Inbox @yopmail.com"]').click();

    // 4. Wait for the inbox frame to load and locate the newest email
    // Yopmail structures its email body inside an iframe with name/id "ifmail"
    const mailFrame = yopmailPage.frameLocator('#ifmail')
    
    // We expect an email with a "Reset Password" link or similar wording, depending on the Supabase template.
    // Instead of relying on the href (which might be a complex Supabase redirect hash), 
    // we look for the actual button text inside the email.
    const magicLinkNode = mailFrame.getByRole('link', { name: /Reset Password/i });
    
    // Sometimes Yopmail throws captchas or the email takes time, add generous timeout
    await magicLinkNode.first().waitFor({ state: 'visible', timeout: 30000 });

    // 5. Extract the <a href="..."> link
    const resetUrl = await magicLinkNode.first().getAttribute('href');
    expect(resetUrl).not.toBeNull();

    // Close the yopmail tab to keep it clean (optional)
    await yopmailPage.close();

    // 6. Navigate back to our app using that exact extracted link
    await page.goto(resetUrl!);

    // 7. Verify the UI is the /reset-password screen
    await expect(page).toHaveURL(/.*\/reset-password.*/);
    await expect(page.getByRole('heading', { name: 'Set New Password' })).toBeVisible();

    // 8. Enter a new password & confirm it
    const newSecurePassword = 'NewSecret!@#456';
    await page.locator('#password').fill(newSecurePassword);
    await page.locator('#confirmPassword').fill(newSecurePassword);

    // 9. Submit and assert the redirect to /dashboard
    const updateBtn = page.getByRole('button', { name: 'Update Password' });
    await updateBtn.click();

    // Success UI is brief, verify it or verify the final redirect directly
    await expect(updateBtn).toBeDisabled();
    await expect(updateBtn).toContainText('Updating...', { ignoreCase: true });

    await expect(page.getByRole('heading', { name: /Password Updated!/i })).toBeVisible();
    
    // Wait for the 2-second timeout redirect to the dashboard
    await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 15000 });
  });
});
