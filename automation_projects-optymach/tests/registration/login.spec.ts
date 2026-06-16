import {test,expect} from "@playwright/test";
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

 
 test.describe('Login', () => {
 test.beforeEach(async ({ page }) => {

       await page.goto("/") // this will go to the base url defined in playwright.config.ts
        await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.Email || 'admin@example.com');
  await page.getByRole('button', { name: 'Login with OTP' }).click();
  await page.getByRole('spinbutton', { name: 'Enter OTP' }).click();
  await page.getByRole('spinbutton', { name: 'Enter OTP' }).fill(process.env.OTP || '123456');
  await page.getByRole('button', { name: 'Continue' }).click();

    })
test('login with valid user', async ({ page }) => {
await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
await page.close();

})
 })


 