import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { getTestData } from '../../utils/testDataHelper';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

const MATCH_CANDIDATE_1 = process.env.MATCH_CANDIDATE_1 || 'Jane Doe';
const MATCH_CANDIDATE_2 = process.env.MATCH_CANDIDATE_2 || 'John Doe';

test('Create Job', async ({ page }) => {
let jobTitle = faker.person.jobTitle()
console.log('Generated Job Title:', jobTitle);
  let JD  = await getTestData(jobTitle);
  console.log('Static Job Description:', JD);
  await page.goto('/user/jobs');
  await page.getByRole('button', { name: /Create New Job|Add Job/ }).click();
  await page.getByRole('textbox', { name: 'Job Title' }).click();
  await page.getByRole('textbox', { name: 'Job Title' }).fill(jobTitle);
  await page.getByRole('textbox', { name: 'Company (Where the Position' }).click();
  await page.getByRole('textbox', { name: 'Company (Where the Position' }).fill('Noida');
  await page.locator('.ql-editor').click();
  await page.locator('.ql-editor').fill(JD); 
await page.locator("//input[@placeholder='Search or Add Skills']").click();
  await page.locator("//input[@placeholder='Search or Add Skills']/../div//span").first().click();
await page.locator("//span[contains(text(),'Select currency')]").click();
  await page.getByRole('option', { name: 'USD' }).click();
await page.getByLabel("Minimum Salary").fill('30000');
await page.getByLabel("Maximum Salary").fill('50000');
  await page.locator("//label[contains(text(),'Employment type')]/../button").first().click();
  await page.getByRole('option', { name: 'Full Time' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Select location' }).click();
  await page.getByRole('option', { name: 'Office' }).click();
  await page.getByRole('textbox', { name: 'Company Office' }).click();
  await page.getByRole('textbox', { name: 'Company Office' }).fill('Noida');
  await page.getByRole('textbox', { name: 'Company Website' }).click();
  await page.getByRole('textbox', { name: 'Company Website' }).fill('www.example.com');
  await page.getByRole('textbox', { name: 'Competitors' }).click();
  await page.getByRole('textbox', { name: 'Competitors' }).fill('resumod,optymatch');
  await page.getByRole('textbox', { name: 'Label/Tags' }).click();
  await page.getByRole('textbox', { name: 'Label/Tags' }).fill('automation,testing');
  await page.locator("//button[contains(text(),'Select date')]").click();
  await page.locator("//button[contains(text(),'16')]").click();
  await page.getByRole('checkbox').click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(5000); // wait for the job to be created
  await expect(page.getByText(jobTitle).first()).toBeVisible({ timeout: 5000 });
  await page.waitForTimeout(2000);
    await page.getByRole('row', { name: `${jobTitle}` }).first().locator('img').click();
  await page.getByRole('row', { name: new RegExp(`Select row ${MATCH_CANDIDATE_1}`) }).getByLabel('Select row').click();
  await page.getByRole('row', { name: new RegExp(`Select row ${MATCH_CANDIDATE_2}`) }).getByLabel('Select row').click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(3000);
  await expect(page.locator('tbody')).toContainText('2');
});