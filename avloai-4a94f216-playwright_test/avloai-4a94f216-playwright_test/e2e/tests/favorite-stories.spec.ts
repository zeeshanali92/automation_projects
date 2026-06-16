import { test, expect } from '@playwright/test';

test.describe('Favorite Stories Flow', () => {
  // Use serial mode to prevent tests from interfering with each other (favorited state is shared)
  test.describe.configure({ mode: 'serial' });

  const baseUrl = process.env.BASE_URL as string;
  const startUrl = process.env.START_URL as string;
  const userEmail = process.env.TEST_USER_EMAIL as string;
  const userPass = process.env.TEST_USER_PASSWORD as string;

  test.beforeEach(async ({ page }) => {
    // Add global listener to dismiss privacy cookie popups
    await page.addLocatorHandler(
      page.getByRole('button', { name: 'Accept All' }),
      async (handler) => {
        try {
          await handler.click({ timeout: 5000 });
        } catch (e) {}
      }
    );

    await page.goto(startUrl);
    
    // Login
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();
    await page.locator('#signin-email').fill(userEmail);
    await page.locator('#signin-password').fill(userPass);
    await page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true }).click();
    
    // Wait for dashboard
    await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 15000 });
  });

  // TF-01: Add to Favorites (Player)
  test('TF-01: Add a story to favorites from the player', async ({ page }) => {
    // Navigate to "My Creations" or use "Your Library" section on dashboard
    // Targeted locator for a story card in the library
    const librarySection = page.locator('section').filter({ hasText: /Your Library/i });
    await librarySection.waitFor({ state: 'visible' });
    
    // Click the first story card/link in Your Library (skipping "See All")
    const storyCard = librarySection.locator('a[href*="/dashboard/storybook/"], a[href*="/dashboard/stories/"]').first();
    await storyCard.waitFor({ state: 'visible' });
    await storyCard.click();

    // Wait for Story Player
    await expect(page).toHaveURL(/.*\/dashboard\/(story|storybook)\/.*/, { timeout: 15000 });

    // Locate Favorite Button (Heart icon)
    // Based on StoryPlayerToolbar.tsx, it's a ghost icon button with Heart SVG
    // For StorybookViewer, text might be "Mark as Favorite"
    // For StoryPlayer, it's just an icon button
    const favoriteButton = page.locator('button').filter({ has: page.locator('svg.lucide-heart') }).first();
    await favoriteButton.waitFor({ state: 'visible' });

    // Ensure it's not already favorited for a clean test
    // If it's already favorited (red heart), click to unfavorite first
    const heartIcon = favoriteButton.locator('svg.lucide-heart');
    const isAlreadyFavorite = await heartIcon.evaluate((el) => el.classList.contains('fill-current') || el.classList.contains('fill-destructive'));
    if (isAlreadyFavorite) {
      await favoriteButton.click();
      // Wait for unfavorite toast and state to settle
      await expect(page.locator('[data-sonner-toast]')).toContainText(/unfavorited|removed from favorites/i);
      await expect(heartIcon).not.toHaveClass(/fill-current|fill-destructive/);
      await page.waitForTimeout(1000); // Give time for UI to update
    }

    // Action: Add to Favorites
    await favoriteButton.click();

    // Verification: Toast Message
    await expect(page.locator('[data-sonner-toast]')).toContainText(/favorite/i);

    // Verification: Visual State
    await expect(heartIcon).toHaveClass(/fill-current|fill-destructive/);
  });

  // TF-02: Remove from Favorites
  test('TF-02: Remove a story from favorites', async ({ page }) => {
    // Navigate to a story
    const librarySection = page.locator('section').filter({ hasText: /Your Library/i });
    await librarySection.waitFor({ state: 'visible' });
    const storyCard = librarySection.locator('a[href*="/dashboard/storybook/"], a[href*="/dashboard/stories/"]').first();
    await storyCard.click();

    await expect(page).toHaveURL(/.*\/dashboard\/(story|storybook)\/.*/, { timeout: 15000 });

    const favoriteButton = page.locator('button').filter({ has: page.locator('svg.lucide-heart') }).first();
    await favoriteButton.waitFor({ state: 'visible' });
    const heartIcon = favoriteButton.locator('svg.lucide-heart');

    // Ensure it IS favorited first
    const isFavorite = await heartIcon.evaluate((el) => el.classList.contains('fill-current') || el.classList.contains('fill-destructive'));
    if (!isFavorite) {
      await favoriteButton.click();
      await expect(page.locator('[data-sonner-toast]')).toContainText(/favorite/i);
      await expect(heartIcon).toHaveClass(/fill-current|fill-destructive/);
      await page.waitForTimeout(1000);
    }

    // Action: Remove from Favorites
    await favoriteButton.click();

    // Verification: Toast Message
    await expect(page.locator('[data-sonner-toast]')).toContainText(/removed|unfavorite/i);

    // Verification: Visual State
    await expect(heartIcon).not.toHaveClass(/fill-current|fill-destructive/);
  });

  // TF-04: Saved Stories List Sync
  test('TF-04: Verify saved stories list in Library', async ({ page }) => {
    // 1. Pick a catalog story from the dashboard
    // Catalog rows (StoryRow, SmartRow) use specific classes: .space-y-2.px-4
    const catalogHeadingLabel = /Top Picks|loving|Discover|Fresh|Adventure/i;
    const catalogRow = page.locator('div.space-y-2.px-4, section.space-y-2.px-4').filter({ 
      has: page.locator('h2').filter({ hasText: catalogHeadingLabel }) 
    }).first();
    
    // Wait for content to load
    await expect(catalogRow).toBeVisible({ timeout: 30000 });
    
    const storyCard = catalogRow.locator('button.group, a.group').first();
    const storyTitle = (await storyCard.locator('h3').first().textContent())?.trim() || '';
    const sectionTitle = await catalogRow.locator('h2').first().textContent();
    
    console.log(`Found catalog story: "${storyTitle}" in section: "${sectionTitle?.trim()}"`);
    await storyCard.click();

    // Wait for Catalog Player
    await expect(page).toHaveURL(/.*\/dashboard\/catalog\/.*/, { timeout: 15000 });

    // 2. Locate Save button (Heart icon)
    // Based on CatalogPlayer.tsx and its subcomponents
    const saveButton = page.locator('button').filter({ has: page.locator('svg.lucide-heart') }).first();
    await saveButton.waitFor({ state: 'visible' });
    const heartIcon = saveButton.locator('svg.lucide-heart');

    // Ensure it's not already saved
    const isSaved = await heartIcon.evaluate((el) => el.classList.contains('fill-destructive'));
    if (isSaved) {
      await saveButton.click();
      await expect(page.locator('[data-sonner-toast]')).toContainText(/removed/i);
      await page.waitForTimeout(1000);
    }

    // 3. Action: Add to Saved
    await saveButton.click();
    await expect(page.locator('[data-sonner-toast]')).toContainText(/added/i, { timeout: 10000 });

    // 4. Navigate to "Saved Stories" via header heart icon
    // The heart icon in DashboardTemplate is a Link
    const headerHeartLink = page.locator('header').locator('a[href*="section=saved"]');
    await headerHeartLink.click();

    // 5. Verify sync
    await expect(page).toHaveURL(/.*section=saved/);
    await expect(page.locator('h1')).toContainText(/Saved Stories/i);
    
    // Check if the story title appears in the list
    await expect(page.locator('h3').filter({ hasText: storyTitle })).toBeVisible({ timeout: 10000 });
  });

  // TF-06: Unfavorite Sync (Disappearance from Saved Stories)
  test('TF-06: Verify story removal from Saved Stories', async ({ page }) => {
    // 1. Pick a catalog story from the dashboard
    const catalogHeadingLabel = /Top Picks|loving|Discover|Fresh|Adventure/i;
    const catalogRow = page.locator('div.space-y-2.px-4, section.space-y-2.px-4').filter({ 
      has: page.locator('h2').filter({ hasText: catalogHeadingLabel }) 
    }).first();
    
    await expect(catalogRow).toBeVisible({ timeout: 30000 });
    const storyCard = catalogRow.locator('button.group, a.group').first();
    const storyTitle = (await storyCard.locator('h3').first().textContent())?.trim() || '';
    console.log(`Testing Removal Sync with: "${storyTitle}"`);
    
    await storyCard.click();
    await expect(page).toHaveURL(/.*\/dashboard\/catalog\/.*/, { timeout: 15000 });

    // 2. Ensure it is favorited
    const saveButton = page.locator('button').filter({ has: page.locator('svg.lucide-heart') });
    await saveButton.waitFor({ state: 'visible' });
    const isFavorited = await saveButton.locator('svg.fill-primary, svg.fill-current').count() > 0;
    
    if (!isFavorited) {
      await saveButton.click();
      await page.waitForTimeout(1000)
       // Verification: Toast Message
    await expect(page.locator('[data-sonner-toast]')).toContainText(/Added to saved stories/i);
    }

    // 3. Go to Saved Stories and verify it's there
    const heartHeaderIcon = page.locator('header').locator('a[href*="section=saved"], button').filter({ has: page.locator('svg.lucide-heart') }).first();
    await heartHeaderIcon.click();
    await expect(page).toHaveURL(/.*section=saved.*/);
    await expect(page.locator('h1')).toContainText(/Saved Stories/i);
    await expect(page.locator('h3').filter({ hasText: storyTitle })).toBeVisible({ timeout: 10000 });

    // 4. Navigate back to that story to unfavorite it
    // We can just go back or click it from the list
    await page.locator('h3').filter({ hasText: storyTitle }).click();
    await expect(page).toHaveURL(/.*\/dashboard\/catalog\/.*/);

    // 5. Unfavorite
    await saveButton.waitFor({ state: 'visible' });
    await saveButton.click();
    await page.waitForTimeout(2000);
        await expect(page.locator('[data-sonner-toast]')).toContainText(/removed|unfavorite/i);


    // 6. Verify disappearance from Saved Stories
    await heartHeaderIcon.click();
    await expect(page).toHaveURL(/.*section=saved.*/);
    // Wait for the list to update/load
    await page.waitForTimeout(2000); 
    await expect(page.locator('h3').filter({ hasText: storyTitle })).not.toBeVisible({ timeout: 10000 });
  });
});
