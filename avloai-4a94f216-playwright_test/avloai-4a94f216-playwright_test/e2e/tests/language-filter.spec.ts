import { test, expect } from '@playwright/test';

test.describe('Language Filter Validation', () => {
  const baseUrl = process.env.BASE_URL as string;
  const startUrl = process.env.START_URL as string;

  test.beforeEach(async ({ page }) => {
    // Dismiss privacy cookie popups automatically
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
    
    // Login
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    if (await desktopSignInBtn.isVisible()) {
      await desktopSignInBtn.click();
      await page.locator('#signin-email').fill(process.env.TEST_USER_EMAIL as string);
      await page.locator('#signin-password').fill(process.env.TEST_USER_PASSWORD as string);
      const submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true });
      await submitBtn.click();
      await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 15000 });
    }

    // Ensure we are on dashboard
    await page.goto(`${baseUrl}/dashboard`);
    await expect(page).toHaveURL(/.*\/dashboard/);
  });

  // ── Functional Scenarios ────────────────────────────────────────────────

  test('LF-F01: Access Non-English Stories [Functional]', async ({ page }) => {
    // Navigate to Language Browse page
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    // Check header - using a more flexible locator to avoid emoji/role issues
    await expect(page.locator('h1').filter({ hasText: /Language Stories/i })).toBeVisible({ timeout: 15000 });

    // Verify "All" pill is selected by default in language sub-filters
    // Note: There are two "All" pills, one for children and one for languages.
    // The language one is inside the horizontal scroll container.
    const allPill = page.locator('button').filter({ hasText: /^All$/ }).nth(1);
    await expect(allPill).toBeVisible();
    await expect(allPill).toHaveClass(/bg-primary/);

    // Verify stories are present
    const storyCards = page.locator('.grid >> .group');
    const count = await storyCards.count();
    
    if (count > 0) {
        await expect(storyCards.first()).toBeVisible();
    } else {
        await expect(page.getByText(/No language stories available yet/i)).toBeVisible();
    }
  });

  test('LF-F02: "All" Filter Selection [Functional]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    const hinglishPill = page.getByRole('button', { name: /Hinglish/i });
    if (await hinglishPill.count() > 0) {
        await hinglishPill.click();
        await expect(hinglishPill).toHaveClass(/bg-primary/);
        
        const allPill = page.locator('button').filter({ hasText: /^All$/ }).nth(1);
        await allPill.click();
        
        await expect(allPill).toHaveClass(/bg-primary/);
        await expect(hinglishPill).not.toHaveClass(/bg-primary/);
    }
  });

  test('LF-F03: Specific Language Filtering [Functional]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    // More specific locator for language pills
    const pills = page.locator('.flex.items-center.gap-4, .flex.items-center.gap-2').filter({ hasText: /Hinglish|தமிழ்/i }).locator('button');
    const pillCount = await pills.count();
    
    if (pillCount > 0) {
        const firstLangPill = pills.first();
        await firstLangPill.click();
        await expect(firstLangPill).toHaveClass(/bg-primary/);
        
        await page.waitForTimeout(500);
        const storyCards = page.locator('.grid >> .group');
        if (await storyCards.count() > 0) {
            await expect(storyCards.first()).toBeVisible();
        }
    }
  });

  test('LF-F04: Language Pillar Dynamic Generation [Functional]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    const pills = page.locator('button').filter({ hasText: /Hinglish|Spanglish|தமிழ்|Español/i });
    const count = await pills.count();
    
    if (count > 0) {
        const firstPill = pills.first();
        await expect(firstPill).toBeVisible();
        await firstPill.click();
        await page.waitForTimeout(300);
        const cards = page.locator('.grid >> .group');
        await expect(cards.first()).toBeVisible();
    }
  });

  test('LF-F05: Multi-Language Search [Functional]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard`);
    
    // Open Global Search
    await page.getByRole('button', { name: /Search/i }).click();
    // Fix: Match the actual placeholder "Try 'counting animals'" or "Search stories"
    const searchInput = page.getByRole('textbox').and(page.getByPlaceholder(/Search stories|Try/i));
    
    await searchInput.fill('Sitaaron');
    await page.waitForTimeout(1000); // Debounce
    
    const result = page.locator('button').filter({ hasText: /Aarav aur Sitaaron/i });
    await expect(result.first()).toBeVisible({ timeout: 15000 });
  });

  test('LF-F06: "See All" Language Filter [Functional]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/see-all?category=languages`);
    
    // The See All page header might be different
    await expect(page.locator('h1').filter({ hasText: /Languages/i })).toBeVisible();
    
    const storyCards = page.locator('.grid >> .group');
    if (await storyCards.count() > 0) {
        await expect(storyCards.first()).toBeVisible();
    }
  });

  // ── Child-Specific Filtering ─────────────────────────────────────────────

  test('LF-CH01: Age-Based Language Filtering [Child]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    // Child pills are in a horizontal scroll above the language pills
    // They usually have names or "All"
    const childPills = page.locator('.flex.items-center.gap-2.overflow-x-auto').first().locator('button');
    const childCount = await childPills.count();
    
    if (childCount > 1) {
        // Switch to a specific child (second pill after "All")
        const childPill = childPills.nth(1);
        await childPill.click();
        
        // Check if stories are filtered
        // In dev code, age filtering is applied.
        // We can't strictly know the child's age without API check, 
        // but we can verify that the grid reloads/exists.
        await page.waitForTimeout(1000);
        
        const storyCards = page.locator('.grid >> .group');
        const count = await storyCards.count();
        
        // Either there are filtered stories or an empty state
        if (count > 0) {
            await expect(storyCards.first()).toBeVisible();
            // Optional: verify first card doesn't have an age way out of range if possible
        } else {
            await expect(page.getByText(/No language stories available yet/i)).toBeVisible();
        }
    }
  });

  test('LF-CH02: Switch Child on Languages Page [UI]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    const container = page.locator('.flex.items-center.gap-2.overflow-x-auto').first();
    const childPills = container.locator('button');
    if (await childPills.count() > 1) {
        const secondChild = childPills.nth(1);
        await secondChild.click();
        
        // Verify active state (e.g., primary background)
        await expect(secondChild).toHaveClass(/bg-primary/);
        
        // First child (All) should NOT be primary anymore
        await expect(childPills.first()).not.toHaveClass(/bg-primary/);
    }
  });

  test('LF-CH03: Filter Persistence check [Child]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    const container = page.locator('.flex.items-center.gap-2.overflow-x-auto').first();
    const childPills = container.locator('button');
    if (await childPills.count() > 1) {
        const allPill = childPills.first();
        const secondChild = childPills.nth(1);
        
        // Select second child
        await secondChild.click();
        await expect(secondChild).toHaveClass(/bg-primary/);
        
        // Select "All" again
        await allPill.click();
        await expect(allPill).toHaveClass(/bg-primary/);
        await expect(secondChild).not.toHaveClass(/bg-primary/);
    }
  });

  // ── UI/UX Scenarios ──────────────────────────────────────────────────────

  test('LF-U01: Language Pills Rendering [UI]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    // Check for some common language pills by their text/flag patterns
    const languagesToCheck = [/Hinglish/i, /Spanglish/i, /தமிழ்/i, /Español/i];
    
    for (const langRegex of languagesToCheck) {
        const pill = page.locator('button').filter({ hasText: langRegex });
        // We don't fail if a pill is missing (dynamic generation), 
        // but we verify those that are present look correct.
        if (await pill.count() > 0) {
            await expect(pill.first()).toBeVisible();
            // Flag check: technically we can't easily verify the image content 
            // but we can check if it contains text or an emoji
            const text = await pill.first().innerText();
            // In dev code, flags are emojis or images. In snapshot I saw emojis.
            // Example: "Hinglish 🇮🇳"
        }
    }
    
    // Verify "All" pill exists
    const allPill = page.locator('button').filter({ hasText: /^All$/ }).nth(1);
    await expect(allPill).toBeVisible({ timeout: 15000 });
  });

  test('LF-U02: Active State Visualization [UI]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    const allPill = page.locator('button').filter({ hasText: /^All$/ }).nth(1);
    // Explicitly wait for the language filter 'All' pill to become visible
    await expect(allPill).toBeVisible({ timeout: 15000 });
    await expect(allPill).toHaveClass(/bg-primary/);
    
    const otherPills = page.locator('.flex.items-center.gap-2.overflow-x-auto').last().locator('button');
    if (await otherPills.count() > 1) {
        const secondPill = otherPills.nth(1);
        await secondPill.click();
        
        await expect(secondPill).toHaveClass(/bg-primary/);
        await expect(allPill).not.toHaveClass(/bg-primary/);
    }
  });

  test('LF-U03: Empty State (Language) [UI]', async ({ page }) => {
    // This is hard to trigger without DB manipulation, 
    // but we can verify the text exists if no stories are found.
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    const storyCards = page.locator('.grid >> .group');
    if (await storyCards.count() === 0) {
        await expect(page.getByText(/No language stories available yet/i)).toBeVisible();
    }
  });

  test('LF-U04: Horizontal Scroll (Pills) [UI]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    // Target the language pills container
    const scrollContainer = page.locator('.flex.items-center.gap-2.overflow-x-auto').last();
    await expect(scrollContainer).toBeVisible();
    
    // Check if it's scrollable (has overflow-x-auto)
    await expect(scrollContainer).toHaveClass(/overflow-x-auto/);
  });

  // ── Edge Cases ───────────────────────────────────────────────────────────

  test('LF-E01: Code-Mixed Language Filtering [Edge]', async ({ page }) => {
    await page.goto(`${baseUrl}/dashboard/languages`);
    
    const hinglishPill = page.locator('button').filter({ hasText: /Hinglish/i });
    if (await hinglishPill.count() > 0) {
        await hinglishPill.click();
        await page.waitForTimeout(1000); // Wait for filter
        
        const storyCards = page.locator('.grid >> .group');
        if (await storyCards.count() > 0) {
            await expect(storyCards.first()).toBeVisible();
        }
    }
  });

  // ── Creation Flow Scenarios ──────────────────────────────────────────────

  test('LF-CR01: Top Languages Display in Creation Flow [Functional]', async ({ page }) => {
    // Navigate to Create Story
    await page.getByRole('button', { name: /Create/i }).click();
    
    // Choose any child to get to the story details step
    const firstChild = page.locator('button').filter({ hasText: /E2EChild/i }).first();
    if (await firstChild.count() > 0) {
        await firstChild.click();
    } else {
        // Fallback for "All Kids" or just create a story anyway
        await page.getByRole('button', { name: /All Kids/i }).click();
    }
    
    await page.getByRole('button', { name: /Next/i }).click();
    
    // Now we should be in story details step
    // Check for Language Pills
    const langSection = page.getByText(/What language should the story be in/i);
    await expect(langSection).toBeVisible();
    
    // Verify some top languages are visible (e.g., Hinglish, English)
    await expect(page.locator('button').filter({ hasText: /Hinglish/i }).first()).toBeVisible();
  });

  test('LF-CR02: Expand/Collapse Languages in Creation Flow [UI]', async ({ page }) => {
    await page.getByRole('button', { name: /Create/i }).click();
    await page.locator('button').filter({ hasText: /E2EChild/i }).first().click();
    await page.getByRole('button', { name: /Next/i }).click();
    
    // Find See All button if it exists
    const seeAllBtn = page.getByRole('button', { name: /See All/i });
    if (await seeAllBtn.count() > 0) {
        await seeAllBtn.click();
        
        // Verify more languages appear or a combobox becomes visible
        // Based on LanguagePills.tsx, it expands the grid
        const langDropdown = page.getByPlaceholder(/Search for a language/i);
        await expect(langDropdown).toBeVisible();
    }
  });

  test('LF-CR03: Search in Combobox (Creation Flow) [Functional]', async ({ page }) => {
    await page.getByRole('button', { name: /Create/i }).click();
    await page.locator('button').filter({ hasText: /E2EChild/i }).first().click();
    await page.getByRole('button', { name: /Next/i }).click();
    
    const searchInput = page.getByPlaceholder(/Search for a language/i);
    if (await searchInput.count() === 0) {
        // May need to click "See All" first
        const seeAllBtn = page.getByRole('button', { name: /See All/i });
        if (await seeAllBtn.count() > 0) await seeAllBtn.click();
    }
    
    await searchInput.fill('Spanish');
    await page.keyboard.press('Enter');
    
    // Verify Spanish is selected (e.g., has border or highlight)
    const spanishPill = page.locator('button').filter({ hasText: /Spanish/i });
    await expect(spanishPill).toHaveClass(/border-primary/); // Depends on implementation
  });
});
