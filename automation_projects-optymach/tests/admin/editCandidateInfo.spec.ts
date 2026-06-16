import { faker } from '@faker-js/faker';
import { test,expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

const CANDIDATE_NAME = process.env.CANDIDATE_NAME || 'Candidate';
const CANDIDATE_EMAIL = process.env.CANDIDATE_EMAIL || 'candidate@example.com';
const CANDIDATE_PHONE = process.env.CANDIDATE_PHONE || '5555555555';

test('Edit candidate info', async ({ page }) => {
await page.goto('/'); // Navigate to the base URL
  await page.getByRole('link', { name: 'Talent Pool', exact: true }).click();
  await page.locator("//input[@placeholder='Search by name or description']").fill(CANDIDATE_NAME);
  await page.waitForTimeout(1000);
  await page.locator("//tbody//tr[1]//button").last().click();
  await page.getByRole('menuitem', { name: 'Edit Data' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill(CANDIDATE_NAME);
  await page.getByRole('textbox', { name: 'Experience' }).click();
  await page.getByRole('textbox', { name: 'Experience' }).fill('5');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: 'Email' }).fill(CANDIDATE_EMAIL);
  await page.getByRole('textbox', { name: 'Phone' }).click();
  await page.getByRole('textbox', { name: 'Phone' }).fill(CANDIDATE_PHONE);
  await page.getByRole('button', { name: 'Select Folder' }).click();
  await page.getByRole('option', { name: 'Engineering', exact: true }).click();
  await page.getByRole('button', { name: 'Select Sector' }).click();
await expect(page.getByRole('option').nth(1)).toBeVisible();
await page.getByRole('option').nth(1).click();
  await page.getByRole('button', { name: 'Select Domain' }).click();
  await page.getByRole('option').first().click();
  await page.getByRole('button', { name: 'Select Job Function' }).click();
  await page.getByRole('option').first().click();
  await page.getByRole('button', { name: 'Select Sector' }).click();
  await page.getByRole('option').nth(1).click();
  await page.getByRole('combobox', { name: 'Currency' }).click();
  await page.getByRole('option', { name: 'USD ($)' }).click();
  await page.getByRole('spinbutton', { name: 'Last Salary' }).click();
  await page.getByRole('spinbutton', { name: 'Last Salary' }).fill('90000');
  await page.getByRole('textbox', { name: 'Year/Job' }).click();
  await page.getByRole('textbox', { name: 'Year/Job' }).fill('5');
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await page.waitForTimeout(1000); // Wait for 2 seconds to ensure the changes are saved
  await page.locator("//input[@placeholder='Search by name or description']").fill(CANDIDATE_NAME);
  await expect(page.getByRole('button', { name: CANDIDATE_NAME, exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Engineering', exact: true })).toBeVisible();
  await expect(page.getByText('5', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Cluster Manager Operations').first()).toBeVisible();
  await expect(page.getByText('Sales').first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Project Management, Agile' })).toBeVisible();
  await expect(page.getByText('5', { exact: true }).nth(1)).toBeVisible();
  await expect(page.getByText('USD')).toBeVisible();
  await expect(page.getByText(CANDIDATE_PHONE).first()).toBeVisible();
  await expect(page.getByRole('table').getByText(CANDIDATE_EMAIL).first()).toBeVisible();
});


test('add notes',async({page})=>{
    const notes = faker.word.noun();
    await page.goto('/');
    await page.getByRole('link', { name: 'Talent Pool', exact: true }).click();
     await page.locator("//input[@placeholder='Search by name or description']").fill(CANDIDATE_NAME);
      await page.waitForTimeout(1000);
     await page.getByRole('button', { name: 'Open menu' }).last().click();
      await page.waitForTimeout(1000);
     await page.getByRole('menuitem', { name: 'Edit Notes' }).click();
     await page.getByRole('textbox').click();
     await page.getByRole('textbox').fill(notes);
     await page.waitForTimeout(1000);
     await page.getByRole('button', { name: 'Save' }).click();
     await expect(page.getByText(notes).first()).toBeVisible();
})