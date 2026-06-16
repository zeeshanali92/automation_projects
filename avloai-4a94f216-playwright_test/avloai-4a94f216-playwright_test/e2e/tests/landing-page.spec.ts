import { test, expect } from '@playwright/test';

test.describe('Landing Page Scenarios (F-005)', () => {
    test.setTimeout(60000); // Increase timeout for Vercel env
    test.beforeEach(async ({ page }) => {
        const url = process.env.START_URL || '/';
        await page.goto(url, { waitUntil: 'networkidle' });

        // Handle cookie consent banner reliably
        const acceptAllBtn = page.getByRole('button', { name: /Accept All/i });
        try {
            if (await acceptAllBtn.isVisible({ timeout: 5000 })) {
                await acceptAllBtn.click();
                await expect(acceptAllBtn).not.toBeVisible();
            }
        } catch (e) {
            // Ignore if not found
        }

        // Scroll to the bottom and back to trigger lazy loading and animations
        await page.evaluate(async () => {
            window.scrollTo(0, document.body.scrollHeight);
            await new Promise(r => setTimeout(r, 500));
            window.scrollTo(0, 0);
        });
        
        await page.waitForTimeout(1000); // Allow layout to settle
    });

    test('NAV-01: Clicking Navbar Logo redirects to Homepage', async ({ page }) => {
        const logo = page.locator('header').getByRole('link').filter({ hasText: 'Avlo' }).first();
        await expect(logo).toBeVisible({ timeout: 15000 });
        await logo.click();
        await expect(page).toHaveURL(/.*\/$/);
    });

    test('NAV-02: Clicking Navbar "Sign In" opens SignInModal', async ({ page }) => {
        const signInBtn = page.locator('header').getByRole('button', { name: /Sign In/i });
        await signInBtn.click();
        
        // Header text is "Welcome back!" in SignInModal.tsx
        const modalHeader = page.getByRole('heading', { name: /Welcome back!/i });
        await expect(modalHeader).toBeVisible({ timeout: 10000 });
    });

    test('NAV-03: Clicking Navbar "Get Started" opens SignUpModal', async ({ page }) => {
        const signUpBtn = page.locator('header').getByRole('button', { name: /Get Started/i });
        await signUpBtn.click();
        
        // Header text is "Almost there!" in SignUpModal.tsx
        const modalHeader = page.getByRole('heading', { name: /Almost there!/i });
        await expect(modalHeader).toBeVisible({ timeout: 10000 });
    });

    test('FTR-01 to FTR-04: Footer main links redirect correctly', async ({ page }) => {
        const footer = page.locator('footer');
        
        const links = [
            { id: 'FTR-01', name: 'Pricing', expected: /\/pricing/ },
            { id: 'FTR-02', name: 'FAQ', expected: /\/faq/ },
            { id: 'FTR-03', name: 'Privacy', expected: /\/privacy/ },
            { id: 'FTR-04', name: 'Terms', expected: /\/terms/ },
        ];

        for (const linkData of links) {
            const link = footer.getByRole('link', { name: linkData.name });
            await link.click();
            await expect(page).toHaveURL(linkData.expected, { timeout: 15000 });
            await page.goto(process.env.START_URL || '/', { waitUntil: 'networkidle' });
        }
    });

    test('FTR-05: Footer Support link has correct mailto', async ({ page }) => {
        const supportLink = page.locator('footer').getByRole('link', { name: /Support/i });
        await expect(supportLink).toHaveAttribute('href', 'mailto:support@avlo.ai');
    });

    test('FTR-06: Footer "Cookie Preferences" button is present', async ({ page }) => {
        const cookieBtn = page.locator('footer').getByRole('button', { name: /Cookie Preferences/i });
        await expect(cookieBtn).toBeVisible();
    });

    test('DISC-01: Story Discovery carousel renders cards', async ({ page }) => {
        try {
            // Target the carousel scroll container specifically
            const carousel = page.locator('.animate-carousel-scroll, [class*="animate-carousel-scroll"]').first();
            await carousel.scrollIntoViewIfNeeded();
            await expect(carousel).toBeVisible({ timeout: 30000 });
            await page.screenshot({ path: 'debug-disc-01.png', fullPage: true });
            
            const cards = carousel.getByRole('button');
            await expect(cards.first()).toBeVisible();
        } catch (error) {
            await page.screenshot({ path: 'failure-disc-01.png', fullPage: true });
            throw error;
        }
    });

    test('DISC-03: Guest Clicking Story Card triggers SignUpModal', async ({ page }) => {
        try {
            const carousel = page.locator('.animate-carousel-scroll, [class*="animate-carousel-scroll"]').first();
            await carousel.scrollIntoViewIfNeeded();
            const firstCard = carousel.getByRole('button').first();
            await firstCard.scrollIntoViewIfNeeded();
            await firstCard.click({ timeout: 30000 });
            await page.screenshot({ path: 'debug-disc-03.png', fullPage: true });
            
            const modalHeader = page.getByRole('heading', { name: /Almost there!/i });
            await expect(modalHeader).toBeVisible();
        } catch (error) {
            await page.screenshot({ path: 'failure-disc-03.png', fullPage: true });
            throw error;
        }
    });

    test('LIB-01: Category Filtering (StoryWall) works', async ({ page }) => {
        try {
            const librarySection = page.locator('section').filter({ hasText: /Explore the library/i });
            await librarySection.scrollIntoViewIfNeeded();
            await expect(librarySection).toBeVisible({ timeout: 30000 });
            
            const categoryBtn = librarySection.getByRole('button', { name: /Adventure/i });
            await categoryBtn.scrollIntoViewIfNeeded();
            await categoryBtn.click();
            await page.screenshot({ path: 'debug-lib-01.png', fullPage: true });
            
            // Active state uses bg-foreground text-background
            await expect(categoryBtn).toHaveClass(/bg-foreground/);
        } catch (error) {
            await page.screenshot({ path: 'failure-lib-01.png', fullPage: true });
            throw error;
        }
    });

    test('LIB-02: StoryWall shows limited number of stories', async ({ page }) => {
        try {
            const librarySection = page.locator('section').filter({ hasText: /Explore the library/i });
            await librarySection.scrollIntoViewIfNeeded();
            await expect(librarySection).toBeVisible({ timeout: 30000 });
            
            const cards = librarySection.locator('img[loading="lazy"]');
            await page.waitForTimeout(2000); // Wait for imagery load
            await page.screenshot({ path: 'debug-lib-02.png', fullPage: true });
            
            const count = await cards.count();
            expect(count).toBeGreaterThan(0);
            expect(count).toBeLessThanOrEqual(16);
        } catch (error) {
            await page.screenshot({ path: 'failure-lib-02.png', fullPage: true });
            throw error;
        }
    });
});
