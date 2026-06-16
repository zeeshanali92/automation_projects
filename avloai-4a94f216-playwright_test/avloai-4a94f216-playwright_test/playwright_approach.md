# Playwright Testing Approach Guide

This document outlines the standard approach for creating Playwright test scripts for any feature flows based on the established signup end-to-end test. Always refer to this guide when creating new automated tests for the application.

## Core Rules

1. **Browser First, Code Second**:
   Before writing any code, always open the browser and perform the intended user flow manually (or via an automated browser agent). The Playwright code should strictly follow and replicate the exact sequence of actions taken during the test run in the browser.

2. **Explicit Data Resetting**:
   Always clear any existing input data in an input field before typing new data. This is crucial as sometimes old state from the browser or prior test steps is unintentionally preserved.
   ```typescript
   await inputLocator.clear();
   await inputLocator.fill('New Data');
   ```

3. **Unique Data Generation**:
   Whenever creating entities (like signing up a new user or creating a new post), always use dynamically generated data.
   ```typescript
   const uniqueEmail = `testing+${Date.now()}@example.com`;
   ```

4. **Required Password Formatting**:
   Unless specifically testing invalid password validation errors, always use the required password format pattern for all signup/login flows:
   ```typescript
   const validPassword = '@#%sidl456';
   await passwordInput.clear();
   await passwordInput.fill(validPassword);
   ```

5. **Robust Locators**:
   Use robust combination locators to flexibly target inputs by placeholder, name tag, type, or specific roles. Prefer user-visible roles where possible.
   ```typescript
   // Example for an email input
   const emailInput = page.getByPlaceholder(/email/i)
       .or(page.locator('input[name="email"]'))
       .or(page.locator('input[type="email"]'));
   
   // Checkbox targeting
   const agreementCheckbox = page.getByRole('checkbox');
   ```

6. **Explicit Verifications**:
   Always end a test interaction flow with explicit assertions confirming that the test reached the intended state. Assert both the expected URL using regex and ensure a visual landmark (like a greeting string or title) is fully visible.
   ```typescript
   // Verification: Check that we land on the post-signup page
   await expect(page).toHaveURL(/.*onboarding|.*dashboard|.*welcome/);
   await expect(page.getByText(/Who's Watching\?/i).first()).toBeVisible({ timeout: 10000 });
   ```

7. **Wait States**:
   Where necessary, allow the first critical input element in a form to wait for visibility before proceeding with filling out the rest of the interactions.
   ```typescript
   await element.first().waitFor({ state: 'visible' });
   ```
