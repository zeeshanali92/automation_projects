import { chromium, FullConfig } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config({path: './.env'});

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch({headless: true,slowMo: 1000,timeout:0});
console.log('Global setup started...');
  // Login
  const optymatchContext = await browser.newContext();
  const optymatchPage = await optymatchContext.newPage();
  console.log('Navigating to the base URL...'+ (config.projects[0].use.baseURL));
  await optymatchPage.goto((config.projects[0].use.baseURL) as string);
  await optymatchPage.getByRole('textbox', { name: 'Email address' }).click();
  await optymatchPage.getByRole('textbox', { name: 'Email address' }).fill((process.env.Email || process.env.EMAIL) as string);
  await optymatchPage.getByRole('button', { name: 'Login with OTP' }).click();
  await optymatchPage.getByRole('spinbutton', { name: 'Enter OTP' }).click();
  await optymatchPage.getByRole('spinbutton', { name: 'Enter OTP' }).fill(process.env.OTP as string);
  await optymatchPage.getByRole('button', { name: 'Continue' }).click();
  await optymatchContext.storageState({ path: 'storage/adminState.json' });
  console.log('Admin login completed and storage state saved.');

}

export default globalSetup; //** why we are exporting ,because when you run any setupe it is by default run this globalSetup function first**//
