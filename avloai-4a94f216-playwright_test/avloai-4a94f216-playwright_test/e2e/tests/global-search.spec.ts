import { test, expect } from '@playwright/test';

test.describe('Global Search (SmartSearchBar) Validation', () => {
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

    await page.goto(startUrl);
    
    // Login
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();
    
    await page.locator('#signin-email').fill(process.env.TEST_USER_EMAIL as string);
    await page.locator('#signin-password').fill(process.env.TEST_USER_PASSWORD as string);
    const submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true });
    await submitBtn.click();
    
    // Ensure we actually landed on dashboard
    await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 15000 });

    // Navigate to Dashboard (where search is prominent)
    await page.goto(`${baseUrl}/dashboard`);
    await expect(page).toHaveURL(/.*\/dashboard$/);
  });

  // ── Group 1: UI & Initial State ──────────────────────────────────────────

  test('GS-U01: Search input visibility [UI]', async ({ page }) => {
    // Search is behind a button in the nav
    const searchBtn = page.getByRole('button', { name: 'Search' });
    await expect(searchBtn).toBeVisible({ timeout: 10000 });
    await searchBtn.click();

    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await expect(searchInput).toBeVisible({ timeout: 10000 });
    
    const placeholder = await searchInput.getAttribute('placeholder');
    expect(placeholder).toBeTruthy();
  });

  test('GS-U02: Trending & Recent visible on focus [UI]', async ({ page }) => {
    const searchBtn = page.getByRole('button', { name: 'Search' });
    await searchBtn.click();

    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await searchInput.focus();

    // Verify Trending header
    await expect(page.getByText('Trending', { exact: false })).toBeVisible();
    
    // Verify at least one category chip
    const categoryChips = page.locator('button:has(span)').filter({ hasText: /🌙|🚀|🐾|✨|📚/ });
    await expect(categoryChips.first()).toBeVisible();
  });

  // ── Group 2: Search Logic ───────────────────────────────────────────────

  test('GS-L01: Search by title [Positive]', async ({ page }) => {
    await page.getByRole('button', { name: 'Search' }).click();
    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await searchInput.fill('Whiskers');
    
    // Wait for results with debounce
    await page.waitForTimeout(1000); 

    // Expecting results in the dropdown
    const results = page.locator('button').filter({ hasText: 'Whiskers' });
    await expect(results.first()).toBeVisible({ timeout: 10000 });
  });

  test('GS-L02: Minimum query length [Logic]', async ({ page }) => {
    await page.getByRole('button', { name: 'Search' }).click();
    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await searchInput.fill('W');
    
    await page.waitForTimeout(500);
    // Dropdown should not show search results for < 2 chars
    await expect(page.getByText('Searching...')).not.toBeVisible();
    await expect(page.locator('button').filter({ hasText: 'Whiskers' })).not.toBeVisible();
  });

  test('GS-L03: Search library story title [Search]', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Test on chromium only');

    // Locate the library section
    const librarySection = page.locator('section').filter({ has: page.getByRole('heading', { name: /Your Library/i }) });
    await expect(librarySection).toBeVisible({ timeout: 15000 });

    // Capture the first story title
    const firstItem = librarySection.locator('.snap-start').first();
    await expect(firstItem).toBeVisible({ timeout: 10000 });

    const titleLocator = firstItem.locator('p.truncate, h3, .font-medium').first();
    const storyTitle = await titleLocator.textContent();
    expect(storyTitle).toBeTruthy();

    const exactTitle = storyTitle?.trim() as string;

    // Search for the same title
    const searchBtn = page.getByRole('button', { name: 'Search' });
    await searchBtn.click();
    
    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await searchInput.fill(exactTitle);
    
    // Wait for results
    await page.waitForTimeout(1500); 

    // Scope to the search overlay to avoid matching elements in the background dashboard
    const searchOverlay = page.locator('.z-\\[70\\]');

    // Verify it is visible on suggestion list
    const suggestionResult = searchOverlay.locator('button', { hasText: exactTitle }).first();
    await expect(suggestionResult).toBeVisible({ timeout: 10000 });

    // Click on it
    await suggestionResult.click();

    // It should redirect and open story page to play
    await expect(page).toHaveURL(/.*\/dashboard\/(catalog|storybook|song)\/[^/]+$/);
  });

  // ── Group 3: Filtering & Scope ──────────────────────────────────────────

  test('GS-F01: Age-based filtering for child [Filtering]', async ({ page }) => {
    // Select a child first (e.g., CH_0025 who is age 5 or so)
    const childBtn = page.locator('button').filter({ hasText: 'CH_0025' });
    if (await childBtn.isVisible()) {
        await childBtn.click();
    }

    await page.getByRole('button', { name: 'Search' }).click();
    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await searchInput.fill('Adventure');
    
    await page.waitForTimeout(1000);
    // Results should be visible
    await expect(page.locator('button').filter({ hasText: 'Adventure' }).first()).toBeVisible();
  });

  // ── Group 4: Navigation ─────────────────────────────────────────────────

  test('GS-N01: Navigate to story page [Navigation]', async ({ page }) => {
    await page.getByRole('button', { name: 'Search' }).click();
    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await searchInput.fill('Whiskers');
    
    const firstResult = page.locator('button').filter({ hasText: 'Whiskers' }).first();
    await firstResult.click();

    await expect(page).toHaveURL(/.*\/dashboard\/catalog\/.*/);
  });

  test('GS-N02: Enter key triggers See All [Navigation]', async ({ page }) => {
    await page.getByRole('button', { name: 'Search' }).click();
    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await searchInput.fill('Dragon');
    await searchInput.press('Enter');

    await expect(page).toHaveURL(/.*\/see-all\?section=search&q=Dragon/);
  });

  test('GS-N03: Clear search via X button [Navigation]', async ({ page }) => {
    await page.getByRole('button', { name: 'Search' }).click();
    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/));
    await searchInput.fill('ClearMe');
    
    // Clear button is the only other button in the search container
    const clearBtn = page.locator('div.relative.mt-1, div.relative').locator('button').filter({ has: page.locator('svg, img') });
    await clearBtn.click();

    await expect(searchInput).toHaveValue('');
  });

  // ── Group 5: Negative & Edge Cases ──────────────────────────────────────

  test('GS-E01: Empty state for dummy query [Negative]', async ({ page }) => {
    await page.getByLabel('Search').click();
    const searchInput = page.locator('input[placeholder*="Search"], input[placeholder*="Try"]').first();
    await expect(searchInput).toBeVisible();
    await searchInput.fill('nonexistentstory123');
    
    // The "No stories found" message appears after debounce
    await expect(page.getByText('No stories found for "nonexistentstory123"')).toBeVisible({ timeout: 15000 });
  });

  test('GS-E02: Escape key closes dropdown [UI]', async ({ page }) => {
    await page.getByLabel('Search').click();
    const searchInput = page.locator('input[placeholder*="Search"], input[placeholder*="Try"]').first();
    await expect(searchInput).toBeVisible();
    
    await searchInput.focus();
    // Verify dropdown is open by checking for "Trending" heading
    await expect(page.getByText('Trending')).toBeVisible();

    await page.keyboard.press('Escape');
    
    // In SearchOverlay, Escape closes the entire overlay
    await expect(searchInput).not.toBeVisible();
  });
});
