import { chromium } from "@playwright/test"



//** This setup file is required if you want to create adminState.json storageState file manually by runny comman npx tsx ./page/auth.setup.ts it will directly run loginState() not need
//extra concept**//
export const loginState = async()=>{
    const browser  = await chromium.launch({headless:false,slowMo: 1000});
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await context.storageState({path:'adminState.json'});
    await page.close();
    process.exit(0); //this tell the node process to exit all asyn operations are done
}
 loginState();