import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config({path: './.env'});
import {faker} from '@faker-js/faker';
import fs from 'fs';


test.describe('User Registration', () => {
  let email: string;
  test.beforeEach(async ({ page }) => {
     email = `nootp.${faker.person.firstName().toLowerCase()}@decodewp.com`;
    let emailArray: string[] = [];
    emailArray.push(email);
    fs.appendFileSync('utils/emails.json', JSON.stringify(emailArray, null, 2));
    await page.goto("/"); // this will go to the base url defined in playwright.config.ts
    await page.getByRole('textbox', { name: 'Email address' }).click();
    await page.getByRole('textbox', { name: 'Email address' }).fill(email);
    await page.getByRole('button', { name: 'Login with OTP' }).click();
    await page.getByRole('spinbutton', { name: 'Enter OTP' }).click();
    await page.getByRole('spinbutton', { name: 'Enter OTP' }).fill(process.env.OTP || '1496542222');
    await page.getByRole('button', { name: 'Continue' }).click();
  })
test('individual singup', async ({ page }) => {
  console.log('Indiviual email : ', email);
  await page.setInputFiles('input[type="file"]', 'tests/registration/pp.jpg');
  await page.getByRole('textbox', { name: 'Full Name' }).click();
  await page.getByRole('textbox', { name: 'Full Name' }).fill(faker.person.fullName());
  await page.getByRole('combobox').filter({ hasText: 'Select State' }).click();
  await page.getByLabel('Maharashtra').getByText('Maharashtra').click();
  await page.getByRole('checkbox', { name: 'I accept the Terms and' }).click();
  await page.getByRole('checkbox', { name: 'I agree to receive marketing' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('div:nth-child(3) > div > .w-\\[22px\\] > .lucide').click();
  await page.locator('.w-\\[22px\\] > .lucide').first().click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue to Dashboard' }).click();
  const dashboard = await page.getByRole('link', { name: 'Dashboard' })
  await dashboard.waitFor();
  await expect(dashboard).toBeVisible();
});
test('company signup', async ({ page }) => {
  console.log('Company email : ', email);
  await page.locator('label').filter({ hasText: 'Company' }).locator('div').click();
  await page.getByRole('textbox', { name: 'Profile Name' }).click();
  await page.getByRole('textbox', { name: 'Profile Name' }).fill('companyprofile');
  await page.getByRole('textbox', { name: 'Company Name' }).click();
  await page.getByRole('textbox', { name: 'Company Name' }).fill(faker.company.name());
  await page.getByRole('combobox').filter({ hasText: 'Select Company Size' }).click();
  await page.getByLabel('Medium (51-200 employees)').getByText('Medium (51-200 employees)').click();
  await page.getByRole('textbox', { name: 'Company Address (optional)' }).click();
  await page.getByRole('textbox', { name: 'Company Address (optional)' }).fill('norway gate ');
  await page.getByRole('combobox').filter({ hasText: 'Select State' }).click();
  await page.getByLabel('Maharashtra').getByText('Maharashtra').click();
  await page.getByRole('textbox', { name: 'Add GST info' }).click();
  await page.getByRole('textbox', { name: 'Add GST info' }).fill('98547859658');
  await page.getByRole('checkbox', { name: 'I accept the Terms and' }).click();
  await page.getByRole('checkbox', { name: 'I agree to receive marketing' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('.w-\\[22px\\] > .lucide').first().click();
  await page.locator('div:nth-child(5) > div > .w-\\[22px\\] > .lucide').click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue to Dashboard' }).click();
  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  await page.waitForTimeout(5000); // wait for the dashboard to load
});

test('company signup without gst', async ({ page }) => {
  await page.locator('label').filter({ hasText: 'Company' }).locator('div').click();
  await page.getByRole('textbox', { name: 'Profile Name' }).click();
  await page.getByRole('textbox', { name: 'Profile Name' }).fill('companyprofile');
  await page.getByRole('textbox', { name: 'Company Name' }).click();
  await page.getByRole('textbox', { name: 'Company Name' }).fill(faker.company.name());
  await page.getByRole('combobox').filter({ hasText: 'Select Company Size' }).click();
  await page.getByLabel('Medium (51-200 employees)').getByText('Medium (51-200 employees)').click();
  await page.getByRole('textbox', { name: 'Company Address (optional)' }).click();
  await page.getByRole('textbox', { name: 'Company Address (optional)' }).fill('norway gate ');
  await page.getByRole('combobox').filter({ hasText: 'Select State' }).click();
  await page.getByLabel('Maharashtra').getByText('Maharashtra').click();
  await page.getByRole('checkbox', { name: 'I accept the Terms and' }).click();
  await page.getByRole('checkbox', { name: 'I agree to receive marketing' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('.w-\\[22px\\] > .lucide').first().click();
  await page.locator('div:nth-child(5) > div > .w-\\[22px\\] > .lucide').click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue to Dashboard' }).click();
  await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
   await page.waitForTimeout(5000); 
});

})
