import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

const MATCH_CANDIDATE_NAME = process.env.MATCH_CANDIDATE_NAME || 'Jane Doe';

test.describe('Job Match Creation', () => {
  test('should be able to create a new job match', async ({ page }) => {
    // Navigate to the Job Match tab
    await page.goto('/')
    await page.getByRole('link', { name: 'Matches' }).click();
    await page.getByRole('button', { name: 'Create a new match' }).click();
    const jdtitle = await page.locator("//div[@class='flex gap-2']//div[contains(@class,'text-[#222]')]").first().textContent();
    console.log("Job Description Title: ", jdtitle);
    await page.getByRole('row', { name: new RegExp(`Select row ${MATCH_CANDIDATE_NAME}`) }).getByLabel('Select row').click();
    await page.getByRole('button', { name: 'Start Matching' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Refresh' }).click();
    await expect(page.getByRole('cell', { name: `${jdtitle}` })).toBeVisible();
    await page.getByText(`${jdtitle}`).first().click();
    await page.getByRole('cell', { name: MATCH_CANDIDATE_NAME }).click();
    await expect(page.getByRole('cell', { name: MATCH_CANDIDATE_NAME })).toBeVisible();
   await page.screenshot({ path: 'tests/screenshots/job-match-creation.png' });
  });
});
