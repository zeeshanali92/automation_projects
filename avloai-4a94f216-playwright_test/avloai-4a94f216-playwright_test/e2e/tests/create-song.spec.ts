import { test, expect } from '@playwright/test';

test.describe('Create Song Flow Validation', () => {
  // High timeout for AI generation
  test.describe.configure({ timeout: 420000 });
  
  const baseUrl = process.env.BASE_URL as string;
  const startUrl = process.env.START_URL as string;
  const userEmail = process.env.TEST_USER_EMAIL as string;
  const userPass = process.env.TEST_USER_PASSWORD as string;

  const loginUser = async (page: any) => {
    // Bypass privacy cookie popups
    await page.addInitScript(() => {
      window.localStorage.setItem('kidstales_cookie_consent', new Date().toISOString());
      window.localStorage.setItem('kidstales_cookie_preferences', JSON.stringify({
        necessary: true,
        analytics: true,
        marketing: true,
        functional: true,
      }));
    });
    
    await page.goto(startUrl);
    
    // Clear inputs before entering details as requested
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();
    
    const emailInput = page.locator('#signin-email');
    await emailInput.fill('');
    await emailInput.fill(userEmail);
    
    const passwordInput = page.locator('#signin-password');
    await passwordInput.fill('');
    await passwordInput.fill(userPass);
    
    const submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true });
    await submitBtn.click();
    
    await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 15000 });
  };

  test('CS-01: Default Creation [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Navigate to Create Song
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Song' }).click();
    await expect(page).toHaveURL(/.*\/dashboard\/songs\/create/);
    await expect(page.getByRole('heading', { name: 'Create a Song' })).toBeVisible();

    // 2. Select a child (first one available)
    const childProfile = page.locator('button').filter({ hasText: /E2EChild|CH_0025|Minimalist Kid/i }).first();
    await expect(childProfile).toBeVisible({ timeout: 10000 });
    await childProfile.click();

    // 3. Create Song (using smart defaults)
    const createBtn = page.getByRole('button', { name: /Create Song/i });
    await expect(createBtn).toBeEnabled();
    await createBtn.click();

    // 4. Verify redirection to song player (Wait for generation start)
    await expect(page).toHaveURL(/.*\/dashboard\/song\/.*/, { timeout: 30000 });
    
    const verseIndicator = page.getByRole('heading', { name: /Verse 1 of/i });
    await expect(verseIndicator).toBeVisible({ timeout: 300000 }); // 5 min wait for generation
  });

  test('CS-02: Custom Idea [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Navigate to Create Song
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Song' }).click();

    // 2. Select a child
    const childProfile = page.locator('button').filter({ hasText: /E2EChild|CH_0025|Minimalist Kid/i }).first();
    await childProfile.click();

    // 3. Enter Custom Idea
    const customIdea = "A song about a little robot who loves to dance in the rain.";
    const ideaInput = page.locator('textarea');
    await ideaInput.fill(customIdea);

    // 4. Create Song
    const createBtn = page.getByRole('button', { name: /Create Song/i });
    await expect(createBtn).toBeEnabled();
    await createBtn.click();

    // 5. Verify redirection and generation
    await expect(page).toHaveURL(/.*\/dashboard\/song\/.*/, { timeout: 30000 });
    const verseIndicator = page.getByRole('heading', { name: /Verse 1 of/i });
    await expect(verseIndicator).toBeVisible({ timeout: 300000 });
  });

  test('CS-03: Suggestion Click [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Navigate to Create Song
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Song' }).click();

    // 2. Click a suggestion pill
    const suggestionPill = page.locator('button').filter({ hasText: /A peaceful tune|A soft song|A song where/i }).first();
    await expect(suggestionPill).toBeVisible({ timeout: 10000 });
    const suggestionText = await suggestionPill.innerText();
    await suggestionPill.click();

    // 3. Verify textarea is filled with suggestion text
    const ideaInput = page.locator('textarea');
    await expect(ideaInput).toHaveValue(suggestionText);

    // 4. Create Song
    const createBtn = page.getByRole('button', { name: /Create Song/i });
    await expect(createBtn).toBeEnabled();
    await createBtn.click();

    // 5. Verify redirection and generation
    await expect(page).toHaveURL(/.*\/dashboard\/song\/.*/, { timeout: 30000 });
    const verseIndicator = page.getByRole('heading', { name: /Verse 1 of/i });
    await expect(verseIndicator).toBeVisible({ timeout: 300000 });
  });

  test('CS-04: Language Change - Hindi [Edge Case]', async ({ page }) => {
    await loginUser(page);

    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Song' }).click();

    // 1. Open Language Picker
    // Try to click the button with flag or "Change" text
    const langBtn = page.locator('button').filter({ hasText: /English \(US\)|Change/i });
    await expect(langBtn).toBeVisible();
    await langBtn.click({ force: true });
    
    // 2. Select Hindi
    const langPicker = page.getByRole('combobox');
    await expect(langPicker).toBeVisible({ timeout: 10000 });
    await langPicker.click({ force: true });
    
    // The popover should appear with options
    const hindiOption = page.locator('[role="option"]').filter({ hasText: /Hindi|हिन्दी/i }).first();
    await expect(hindiOption).toBeVisible({ timeout: 10000 });
    await hindiOption.click({ force: true });

    // 3. Verify selection
    await expect(page.locator('button').filter({ hasText: /Hindi|हिन्दी/i })).toBeVisible();

    // 4. Create Song
    const createBtn = page.getByRole('button', { name: /Create Song/i });
    await createBtn.click();

    // 5. Verify redirection and content
    await expect(page).toHaveURL(/.*\/dashboard\/song\/.*/, { timeout: 30000 });
    const verseIndicator = page.getByRole('heading', { name: /Verse 1 of/i });
    await expect(verseIndicator).toBeVisible({ timeout: 300000 });

    // 6. Deep Verification: Ensure lyrics contain Hindi characters (Devanagari Unicode range)
    // The lyrics container class is based on SongPlayer.tsx structure
    const lyricsContainer = page.locator('div.text-center > div.space-y-1');
    await expect(lyricsContainer).toContainText(/[\u0900-\u097F]/);
  });

  test('CS-05: Mood Selection Logic [UI/UX Validation]', async ({ page }) => {
    await loginUser(page);

    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Song' }).click();

    // 1. Select Upbeat
    await page.getByRole('button', { name: /Upbeat/i }).click({ force: true });
    
    // 2. Verify Label Updates (Correcting label from code analysis)
    await expect(page.getByText('What should this upbeat teach?')).toBeVisible({ timeout: 10000 });

    // 3. Select Lullaby
    await page.getByRole('button', { name: /Lullaby/i }).click({ force: true });
    await expect(page.getByText('What should this lullaby teach?')).toBeVisible({ timeout: 10000 });

    // 4. Select Calm
    await page.getByRole('button', { name: /Calm/i }).click({ force: true });
    await expect(page.getByText('What should this calm teach?')).toBeVisible({ timeout: 10000 });
  });

  test('CS-06: Second Song Flow [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // Initial check of song count (optional but good)
    // Create first song (Default)
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Song' }).click();
    await page.getByRole('button', { name: /Create Song/i }).click();
    await expect(page).toHaveURL(/.*\/dashboard\/song\/.*/, { timeout: 30000 });
    const songId1 = page.url().split('/').pop();

    // The SongViewer page doesn't have the dashboard banner, so navigate back via URL or Go back
    await page.goto('/dashboard/songs/create'); // Use direct navigation or relative
    
    // Create second song (Custom)
    await page.locator('textarea').fill("A second song about space travel.");
    await page.getByRole('button', { name: /Create Song/i }).click();
    await expect(page).toHaveURL(/.*\/dashboard\/song\/.*/, { timeout: 30000 });
    const songId2 = page.url().split('/').pop();

    expect(songId1).not.toBe(songId2);
  });

  test('CS-07: Share Dialog Validation [UI Validation]', async ({ page }) => {
    await loginUser(page);

    // 1. Create a song (fastest default)
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Song' }).click();
    await page.getByRole('button', { name: /Create Song/i }).click();

    // 2. Wait for generation
    const verseIndicator = page.getByRole('heading', { name: /Verse 1 of/i });
    await expect(verseIndicator).toBeVisible({ timeout: 300000 });

    // 3. Click Share
    // The share button is in the player header/controls
    const shareBtn = page.getByRole('button').filter({ hasText: /Share/i }).first();
    await expect(shareBtn).toBeVisible();
    await shareBtn.click();

    // 4. Verify Share Dialog
    await expect(page.getByText('Share this song')).toBeVisible();
    await expect(page.getByRole('button', { name: /Copy Link/i })).toBeVisible();
    
    // 5. Close Dialog
    await page.keyboard.press('Escape');
    await expect(page.getByText('Share this song')).toBeHidden();
  });

  test('CS-08: Delete Song Validation [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Create a song
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Song' }).click();
    await page.getByRole('button', { name: /Create Song/i }).click();

    // 2. Wait for generation
    const verseIndicator = page.getByRole('heading', { name: /Verse 1 of/i });
    await expect(verseIndicator).toBeVisible({ timeout: 300000 });
    const songUrl = page.url();

    // 3. Click Delete
    // The delete button (Trash2 icon) is in the player header
    const deleteBtn = page.locator('button').filter({ has: page.locator('svg.lucide-trash2') });
    await expect(deleteBtn).toBeVisible();
    await deleteBtn.click();

    // 4. Verify Toast and Redirection
    await expect(page.getByText(/Song deleted/i)).toBeVisible();
    await expect(page).toHaveURL(/.*\/dashboard\/storybooks.*/); // It navigates to storybooks list
  });
});
