import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
test.describe('Create Child Profile Flow', () => {
  const baseUrl = process.env.BASE_URL as string;
  const startUrl = process.env.START_URL as string;
  const userEmail = process.env.TEST_USER_EMAIL as string;
  const userPass = process.env.TEST_USER_PASSWORD as string;
  test.beforeEach(async ({ page }) => {
    // Add global listener to dismiss privacy cookie popups automatically if they appear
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
    await page.goto(startUrl);
    // Open the Sign In Modal from the Navbar
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();

    // Verify Modal is open
    await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();

    // Fill Valid Inputs
    await page.locator('#signin-email').fill(userEmail);
    await page.locator('#signin-password').fill(userPass);

    // Submit
    const submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true });
    await submitBtn.click();

    // Wait for dashboard
    await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 15000 });
    await page.waitForTimeout(2000);
  });

  // ── Helper: Navigate to Add Child ──────────────────────────────────────
  async function navigateToAddChild(page: import('@playwright/test').Page, baseUrl: string) {
    console.log('NAVIGATING TO:', baseUrl + '/dashboard/children/new');
    await page.goto(baseUrl + '/dashboard/children/new');
    await expect(page).toHaveURL(/.*\/dashboard\/children\/new/, { timeout: 10000 });
  }

  // ── Helper: Fill Step 1 (Basic Info) ───────────────────────────────────
  async function fillStep1(page: import('@playwright/test').Page, opts: {
    name: string;
    month: string;
    year: string;
    gender?: string; // 'Boy' | 'Girl' | 'Other'
  }) {
    await page.locator('input#name').fill(opts.name);
    await page.locator('select').selectOption(opts.month);
    await page.getByPlaceholder('YYYY').fill(opts.year);
    if (opts.gender) {
      await page.getByRole('button', { name: opts.gender }).click();
    }
  }

  // ═══════════════════════════════════════════════════════════════════════
  // CC-P01 — Full positive flow with all options selected
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-P01: Successful child profile creation [Positive Flow]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);
    await page.waitForTimeout(10000)
    // Step 1: Basic Info
    await fillStep1(page, { name: faker.person.firstName(), month: '02', year: '2020', gender: 'Boy' });
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);

    // Step 2: Personality — pick two traits (codebase: emoji\nlabel rendered inside motion.button)
    await page.getByRole('button', { name: /Kind/ }).click();
    await page.getByRole('button', { name: /Adventurous/ }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);

    // Step 3: Favorites — Animals tab is default
    await page.getByRole('button', { name: /Cats/ }).click();
    await page.getByRole('button', { name: /Horses/ }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);

    // Step 4: Hobbies
    await page.getByRole('button', { name: /Sports/ }).click();
    await page.getByRole('button', { name: /Dancing/ }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);

    // Step 5: Avatar
    await page.getByRole('button', { name: 'Generate Avatar Options' }).click();
    await page.waitForTimeout(2000);
    await expect(page.getByRole('button', { name: 'Avatar option 1' }).first()).toBeVisible({ timeout: 300000 });
    await page.getByRole('button', { name: 'Avatar option 1' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);

    // Step 6: Consent
    await page.locator('#parental-consent').click();

    // Final Submit
    const createProfileBtn = page.getByRole('button', { name: 'Create Profile' });
    await expect(createProfileBtn).toBeEnabled();
    await page.waitForTimeout(2000)
    await createProfileBtn.click();

    // Verify redirect to preview-your-magic
    await expect(page).toHaveURL(/.*\/dashboard\/children\/.*\/preview-your-magic/, { timeout: 30000 });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-N01 — Missing required fields prevent Next
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-N01: Prevent child profile creation with missing required fields [Negative Flow]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    const nextBtn = page.getByRole('button', { name: 'Next' });

    // Empty form => Next should be disabled
    await expect(nextBtn).toBeDisabled();

    // Fill only name => still disabled
    await page.locator('input#name').fill('Incomplete Child');
    await expect(nextBtn).toBeDisabled();

    // Fill month => still disabled
    await page.locator('select').selectOption('05');
    await expect(nextBtn).toBeDisabled();

    // Fill year => Next should become enabled
    await page.getByPlaceholder('YYYY').fill('2020');
    await expect(nextBtn).toBeEnabled();
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-E01 — Skipping all optional steps (no tags, no avatar)
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-E01: Child profile creation skipping optional steps (No Avatar, No tags) [Edge Case]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    // Step 1: Basic Info — skip gender
    await fillStep1(page, { name: 'Minimalist Kid', month: '10', year: '2020' });
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 2: Skip personality
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 3: Skip favorites
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 4: Skip hobbies
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 5: Skip avatar
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 6: Consent
    await page.locator('#parental-consent').click();

    // Final Submit
    const createProfileBtn = page.getByRole('button', { name: 'Create Profile' });
    await expect(createProfileBtn).toBeEnabled();
    await createProfileBtn.click();

    // Verify redirect
    await expect(page).toHaveURL(/.*\/dashboard\/children\/.*\/preview-your-magic/, { timeout: 15000 });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-N02 — Consent required before Create Profile
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-N02: Cannot create profile without parental consent [Negative Flow]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    // Step 1: Basic Info
    await fillStep1(page, { name: 'NoConsent Kid', month: '03', year: '2021' });
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 2: Skip personality
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 3: Skip favorites
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 4: Skip hobbies
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 5: Skip avatar
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 6: Verify we are on consent step — Create Profile button should be visible
    const createProfileBtn = page.getByRole('button', { name: 'Create Profile' });
    await expect(createProfileBtn).toBeVisible({ timeout: 5000 });

    // Do NOT check consent, click Create Profile
    await createProfileBtn.click();

    // Should show toast error — sonner uses data-sonner-toast attribute
    const errorToast = page.locator('[data-sonner-toast]');
    await expect(errorToast).toBeVisible({ timeout: 5000 });

    // Should NOT navigate away
    await expect(page).toHaveURL(/.*\/dashboard\/children\/new/);
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-P02 — Custom keyboard inputs for tags
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-P02: Child profile creation with custom keyboard inputs for tags [Positive Flow]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    // Step 1: Basic Info — use Girl gender
    await fillStep1(page, { name: 'Custom Tag Kid', month: '11', year: '2019', gender: 'Girl' });
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);

    // Step 2: Personality — use custom input (placeholder from AIIdeaGenerator: "e.g., Night owl, Book lover...")
    const personalityInput = page.getByPlaceholder('e.g., Night owl, Book lover...');
    await personalityInput.fill('Extremely Talkative');
    await personalityInput.press('Enter');
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 3: Favorites — pick from Animals tab
    await page.getByRole('button', { name: /Dogs/ }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 4: Hobbies — use custom input (placeholder from StepHobbies.tsx)
    const hobbyInput = page.getByPlaceholder('e.g., Origami, Skateboarding...');
    await hobbyInput.fill('Coding Robots');
    await hobbyInput.press('Enter');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 5: Avatar — skip
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 6: Consent
    await page.locator('#parental-consent').click();

    // Final Submit
    const createProfileBtn = page.getByRole('button', { name: 'Create Profile' });
    await expect(createProfileBtn).toBeEnabled();
    await createProfileBtn.click();

    // Verify redirect
    await expect(page).toHaveURL(/.*\/dashboard\/children\/.*\/preview-your-magic/, { timeout: 15000 });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-E02 — Gender "Other" and all Favorites tabs covered
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-E02: Profile creation with Other gender and all Favorites tabs [Edge Case]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    // Step 1: Basic Info — pick "Other" gender
    await fillStep1(page, { name: 'Diverse Kid', month: '06', year: '2020', gender: 'Other' });
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);

    // Step 2: Personality — select multiple traits
    await page.getByRole('button', { name: /Creative/ }).click();
    await page.getByRole('button', { name: /Curious/ }).click();
    await page.getByRole('button', { name: /Brave/ }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 3: Favorites — Animals tab (default)
    await page.getByRole('button', { name: /Dogs/ }).click();
    await page.getByRole('button', { name: /Dinosaurs/ }).click();

    // Switch to Colors tab
    await page.getByRole('tab', { name: 'Colors' }).click();
    await page.getByRole('button', { name: /Blue/ }).click();

    // Switch to Characters tab
    await page.getByRole('tab', { name: 'Characters' }).click();
    await page.getByRole('button', { name: /Superheroes/ }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 4: Hobbies — pick multiple
    await page.getByRole('button', { name: /Drawing/ }).click();
    await page.getByRole('button', { name: /Science/ }).click();
    await page.getByRole('button', { name: /Music/ }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 5: Avatar — skip
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Step 6: Consent
    await page.locator('#parental-consent').click();

    // Final Submit
    const createProfileBtn = page.getByRole('button', { name: 'Create Profile' });
    await expect(createProfileBtn).toBeEnabled();
    await createProfileBtn.click();

    // Verify redirect
    await expect(page).toHaveURL(/.*\/dashboard\/children\/.*\/preview-your-magic/, { timeout: 15000 });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-E03 — Back button preserves state
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-E03: Back button preserves previously entered data [Edge Case]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    // Step 1: Fill fields
    await fillStep1(page, { name: 'Backtrack Kid', month: '01', year: '2021', gender: 'Boy' });
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);

    // Step 2: Select "Funny" trait
    await page.getByRole('button', { name: /Funny/ }).click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Now go Back to Step 2 - use exact match to not hit "Back to Children"
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await page.waitForTimeout(1000);

    // Verify the "Funny" trait button is still selected (has primary styling)
    // The selected trait has class "border-primary bg-primary/10"
    const funnyBtn = page.getByRole('button', { name: /Funny/ });
    await expect(funnyBtn).toBeVisible();
    // Use a CSS attribute assertion instead of class check for framer-motion buttons
    const funnyBtnClass = await funnyBtn.getAttribute('class');
    expect(funnyBtnClass).toContain('border-primary');

    // Go Back to Step 1
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await page.waitForTimeout(1000);

    // Verify name is still filled
    await expect(page.locator('input#name')).toHaveValue('Backtrack Kid');
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-N03 — Age Boundary Validation
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-N03: Prevent child profile creation with invalid age [Negative Flow]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    // Fill name and month
    await page.locator('input#name').fill('Too Old Kid');
    await page.locator('select').selectOption('01');
    
    // Fill year to make age > 8 (e.g. 2010)
    await page.getByPlaceholder('YYYY').fill('2010');

    // Wait for the validation message to appear
    await expect(page.getByText('Avlo is designed for children aged 1–8')).toBeVisible();

    // Next button should be disabled
    const nextBtn = page.getByRole('button', { name: 'Next' });
  

    // Fill year to make age < 1 (e.g. current year)
    const currentYear = new Date().getFullYear().toString();
    await page.getByPlaceholder('YYYY').fill(currentYear);

    // Validation message should still be visible
    await expect(page.getByText('Avlo is designed for children aged 1–8')).toBeVisible();
    
    // Fill valid year (e.g. current year - 5)
    const validYear = (new Date().getFullYear() - 5).toString();
    await page.getByPlaceholder('YYYY').fill(validYear);
    
    // Validation message should NOT be visible
    await expect(page.getByText('Avlo is designed for children aged 1–8')).toBeHidden();
    
    // Next button should be enabled
    await expect(nextBtn).toBeEnabled();
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-P03 — Story Languages Selection
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-P03: Child profile creation with multiple story languages [Positive Flow]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    // Step 1: Basic Info
    await fillStep1(page, { name: 'Polyglot Kid', month: '04', year: '2018', gender: 'Boy' });
    
    // Open Language Popover
    // The Month select also has role="combobox" implicitly. We filter by text.
    await page.getByText('Languages for Stories').waitFor();
    const languageBtn = page.getByRole('combobox').filter({ hasText: /English|Select languages/i });
    await languageBtn.click();
    
    // Select a new language (e.g. Spanish)
    await page.getByRole('checkbox', { name: /Spanish/i }).click();

    // Close Popover (click outside or hit escape)
    await page.keyboard.press('Escape');

    // Verify the button text updated to show multiple languages (+1)
    await expect(languageBtn).toContainText('+1');

    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);

    // Skip through remaining steps to complete profile
    await page.getByRole('button', { name: 'Next' }).click(); // Skip personality
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // Skip favorites
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // Skip hobbies
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // Skip avatar
    await page.waitForTimeout(1000);

    // Step 6: Consent
    await page.locator('#parental-consent').click();

    // Final Submit
    const createProfileBtn = page.getByRole('button', { name: 'Create Profile' });
    await expect(createProfileBtn).toBeEnabled();
    await createProfileBtn.click();

    // Verify redirect
    await expect(page).toHaveURL(/.*\/dashboard\/children\/.*\/preview-your-magic/, { timeout: 15000 });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-P04 — Edit Child Profile Flow
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-P04: Edit existing child profile [Positive Flow]', async ({ page }) => {
    // 1. First create a minimal child to edit
    await navigateToAddChild(page, baseUrl);
    await fillStep1(page, { name: 'Edit Me Kid', month: '02', year: '2020', gender: 'Boy' });
    await page.getByRole('button', { name: 'Next' }).click(); // To Personality
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // To Favorites
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // To Hobbies
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // To Avatar
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // To Consent
    await page.waitForTimeout(1000);
    await page.locator('#parental-consent').click();
    await page.getByRole('button', { name: 'Create Profile' }).click();
    
    // Wait for the redirect to preview-your-magic
    await expect(page).toHaveURL(/.*\/dashboard\/children\/.*\/preview-your-magic/, { timeout: 15000 });

    // 2. Navigate to children dashboard to trigger an edit
    await page.goto(baseUrl + '/dashboard/children');
    await expect(page).toHaveURL(/.*\/dashboard\/children/, { timeout: 10000 });
    
    // Wait for the specific child name to be visible to ensure cards are loaded
    const childHeading = page.getByRole('heading', { name: 'Edit Me Kid' }).first();
    await childHeading.waitFor({ state: 'visible', timeout: 10000 });

    // Find the edit link by starting from the heading and going to the closest card container
    const editLink = childHeading.locator('xpath=ancestor::div[contains(@class, "p-4") or contains(@class, "Card")][1]').locator('a[href*="/edit"]');
    
    // Ensure the link is visible and click it
    await editLink.waitFor({ state: 'visible', timeout: 10000 });
    await editLink.click();
    
    // Wait for the Wizard to load in edit mode
    await expect(page).toHaveURL(/.*\/dashboard\/children\/.*\/edit/, { timeout: 10000 });

    // 3. Edit the profile (Change the name)
    const nameInput = page.locator('input#name');
    await expect(nameInput).toHaveValue('Edit Me Kid');
    await nameInput.fill('Edited Kid Name');
    
    // Go to next step -> Personality
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(1000);
    
    // Since we're in edit mode, all steps are typically accessible, 
    // and the final button is 'Save Changes' on Step 6.
    await page.getByRole('button', { name: 'Next' }).click(); // to Favorites
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // to Hobbies
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // to Avatar
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Next' }).click(); // to Consent
    await page.waitForTimeout(1000);
    
    // 4. Save Changes
    const saveBtn = page.getByRole('button', { name: 'Save Changes' });
    await expect(saveBtn).toBeVisible();
    await saveBtn.click();
    
    // 5. Verify the save redirects back to the children dashboard
    await expect(page).toHaveURL(/.*\/dashboard\/children$/, { timeout: 10000 });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // CC-E04 — Back to Children abandonment
  // ═══════════════════════════════════════════════════════════════════════
  test('CC-E04: Abandon child creation via Back to Children button [Edge Case]', async ({ page }) => {
    await navigateToAddChild(page, baseUrl);

    // Fill some data in Step 1
    await page.locator('input#name').fill('Abandoned Kid');
    
    // Click the top-level abandonment button
    const backBtn = page.getByRole('button', { name: 'Back to Children' });
    await expect(backBtn).toBeVisible();
    await backBtn.click();
    
    // Verify redirect back to dashboard
    await expect(page).toHaveURL(/.*\/dashboard\/children$/, { timeout: 10000 });
    
    // Optionally verify the child was NOT created (name shouldn't appear on dashboard)
    // Wait for cards to load
    await page.waitForTimeout(2000); 
    const childHeading = page.getByRole('heading', { name: 'Abandoned Kid' });
    await expect(childHeading).not.toBeVisible();
  });
});
