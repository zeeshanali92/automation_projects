import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import path from 'path';

/**
 * CS-P01: Create Person (Photo Mode)
 * Steps:
 * 1. Navigate to Hub -> Click "Create New".
 * 2. Enter Name.
 * 3. Select "Person" -> "Mom".
 * 4. Upload Photo.
 * 5. Wait for AI to generate avatars (automatic).
 * 6. Select an avatar -> Review Voice -> Click "Create".
 * Expected: Character saved; Hub shows card.
 */

test.describe('Create Character Flow', () => {
    const userEmail = process.env.TEST_USER_EMAIL as string;
    const userPass = process.env.TEST_USER_PASSWORD as string;
    const startUrl = process.env.START_URL as string;
    const baseUrl = process.env.BASE_URL as string;

    const loginUser = async (page: any) => {
        // Bypass privacy cookie popups
        await page.addInitScript(() => {
            window.localStorage.setItem('kidstales_cookie_consent', new Date().toISOString());
            window.localStorage.setItem('kidstales_cookie_preferences', JSON.stringify({
                necessary: true,
                analytics: true,
                marketing: true,
                functional: true,
            }));
        });

        await page.goto(startUrl);
        
        const signInBtn = page.getByRole('button', { name: /Sign In/i }).first();
        await signInBtn.click();
        
        const dialog = page.getByRole('dialog');
        await dialog.locator('#signin-email').fill(userEmail);
        await dialog.locator('#signin-password').fill(userPass);
        const submitBtn = dialog.getByRole('button', { name: 'Sign In', exact: true });
        await submitBtn.click();
        
        await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 20000 });
        console.log('Login successful, on dashboard');
        await page.screenshot({ path: 'debug-after-login.png' });
    };

    test.beforeEach(async ({ page }) => {
        await loginUser(page);
        console.log('Navigating to characters hub...');
        await page.goto(`${baseUrl}/dashboard/characters`);
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 10000 });
        console.log('Hub loaded');
        await page.screenshot({ path: 'debug-hub-loaded.png' });
    });

    test('CS-P01: Create Person (Photo Mode) [Positive Flow]', async ({ page }) => {
        // Wait for page to be stable
        await page.waitForLoadState('networkidle');

        // UI says "Create Your First Character" if empty, "Create New" (top right), or "Add Character" (card).
        const createBtn = page.getByRole('button').or(page.getByRole('heading')).filter({ hasText: /Create Your First Character|Create New|Add Character/i }).first();
        
        console.log('Waiting for create button...');
        await expect(createBtn).toBeVisible({ timeout: 20000 });
        console.log('Clicking create button');
        await createBtn.click();

        await page.waitForTimeout(1000); // Wait for modal/content to appear
        console.log('Character creator visible');
        await page.screenshot({ path: 'debug-creator-visible.png' });

        // 1. Enter Name
        const name = faker.person.firstName() + ' ' + faker.person.lastName();
        console.log(`Entering name: ${name}`);
        await page.getByPlaceholder(/e.g., Grandma Rose, Uncle John/i).fill(name);

        // 2. Select "Person" (default) and "Mom" in "Who is this?"
        console.log('Selecting Person and Mom');
        await page.getByRole('button', { name: 'Person' }).click();
        await page.locator('button:has-text("Select...")').click();
        await page.getByRole('option', { name: 'Mom' }).click();

        // 3. Upload Photo
        console.log('Uploading photo...');
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.getByText(/Drop photos or click to upload/i).click();
        const fileChooser = await fileChooserPromise;
        
        // Use real test data as requested
        const testImagePath = path.resolve(__dirname, '..', 'testdata', 'cat.jpg');
        await fileChooser.setFiles(testImagePath);

        // 4. Wait for AI to generate avatars
        console.log('Waiting for AI avatar generation (up to 5 mins)...');
        const firstAvatarImg = page.locator('img[alt^="Avatar option"]').first();
        await expect(firstAvatarImg).toBeVisible({ timeout: 300000 });
        console.log('Avatar generated!');
        await page.screenshot({ path: 'debug-avatar-ready.png' });

        // 5. Select the first avatar (usually auto-selected, but let's be sure)
        await page.waitForTimeout(2000)
        const firstAvatarBtn = page.getByRole('button').filter({ has: firstAvatarImg }).first();
        await firstAvatarBtn.click();

        // 6. Voice Step
        console.log('Verifying voice assignment...');
        // The "Auto-assigned" badge might disappear quickly after the voice is selected,
        // so we check for the presence of the voice "Preview" button which indicates a selection.
        await expect(page.getByRole('button', { name: /Preview/i })).toBeVisible({ timeout: 15000 });
        
        // 7. Final Create
        console.log('Clicking final Create Character button');
        const finalCreateBtn = page.getByRole('button', { name: 'Create Character', exact: true });
        await expect(finalCreateBtn).toBeEnabled();
        await finalCreateBtn.click();

        // 8. Verify redirect
        console.log('Waiting for Hub redirect...');
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 20000 });
        console.log('Redirect successful');
        
        await expect(page.getByRole('heading', { name: name })).toBeVisible({ timeout: 50000 });
        console.log('CS-P01 Success!');
        await page.screenshot({ path: 'debug-final-hub.png' });
    });

    test('CS-P02: Create Person (Multi-Photo Mode) [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        const createBtn = page.getByRole('button').or(page.getByRole('heading')).filter({ hasText: /Create Your First Character|Create New|Add Character/i }).first();
        await expect(createBtn).toBeVisible({ timeout: 20000 });
        await createBtn.click();

        // 1. Enter Name
        const name = faker.person.firstName() + ' ' + faker.person.lastName();
        console.log(`Entering name: ${name}`);
        await page.getByPlaceholder(/e.g., Grandma Rose, Uncle John/i).fill(name);

        // 2. Select "Person" and "Dad"
        console.log('Selecting Person and Dad');
        await page.getByRole('button', { name: 'Person' }).click();
        await page.locator('button:has-text("Select...")').click();
        await page.getByRole('option', { name: 'Dad' }).click();

        // 3. Upload Multiple Photos
        console.log('Uploading multiple photos...');
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.getByText(/Drop photos or click to upload/i).click();
        const fileChooser = await fileChooserPromise;
        
        const testImagePath1 = path.resolve(__dirname, '..', 'testdata', 'cat.jpg');
        const testImagePath2 = path.resolve(__dirname, '..', 'testdata', 'cat2.jpg');
        await fileChooser.setFiles([testImagePath1, testImagePath2]);

        // Verify multiple photos are visible in the grid (at least 2)
        await expect(page.locator('img[alt^="Photo "]')).toHaveCount(2, { timeout: 10000 });

        // 4. Wait for AI to generate avatars
        console.log('Waiting for AI avatar generation...');
        const firstAvatarImg = page.locator('img[alt^="Avatar option"]').first();
        await expect(firstAvatarImg).toBeVisible({ timeout: 300000 });

        // 5. Select the first avatar
        const firstAvatarBtn = page.getByRole('button').filter({ has: firstAvatarImg }).first();
        await firstAvatarBtn.click();

        // 6. Voice Step
        console.log('Verifying voice assignment...');
        await expect(page.getByRole('button', { name: /Preview/i })).toBeVisible({ timeout: 15000 });
        
        // 7. Final Create
        console.log('Clicking final Create Character button');
        const finalCreateBtn = page.getByRole('button', { name: 'Create Character', exact: true });
        await expect(finalCreateBtn).toBeEnabled();
        await finalCreateBtn.click();

        // 8. Verify Hub redirect
        console.log('Waiting for Hub redirect...');
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 20000 });
        await expect(page.getByRole('heading', { name: name })).toBeVisible({ timeout: 30000 });
        console.log('CS-P02 Success!');
    });

    test('CS-P03: Create Person (Describe Mode) [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        const createBtn = page.getByRole('button').or(page.getByRole('heading')).filter({ hasText: /Create Your First Character|Create New|Add Character/i }).first();
        await expect(createBtn).toBeVisible({ timeout: 20000 });
        await createBtn.click();

        // 1. Enter Name
        const name = 'Professor Snape';
        console.log(`Entering name: ${name}`);
        await page.getByPlaceholder(/e.g., Grandma Rose, Uncle John/i).fill(name);

        // 2. Select "Person" and "Uncle"
        console.log('Selecting Person and Uncle');
        await page.getByRole('button', { name: 'Person' }).click();
        await page.locator('button:has-text("Select...")').click();
        await page.getByRole('option', { name: 'Uncle' }).click();

        // 3. Switch to "Describe with AI"
        console.log('Switching to Describe Mode');
        const describeTab = page.getByText(/Describe with AI/i);
        await expect(describeTab).toBeVisible({ timeout: 10000 });
        await describeTab.click();

        // 4. Enter Description
        const description = "A tall, thin man with sallow skin, a hooked nose, and shoulder-length, greasy black hair.";
        console.log('Entering description');
        await page.locator('textarea').fill(description);
        
        // 5. Trigger Generation
        console.log('Triggering generation');
        await page.getByRole('button', { name: 'Generate Avatars', exact: true }).click();

        // 6. Wait for AI to generate avatars
        console.log('Waiting for AI avatar generation...');
        const firstAvatarImg = page.locator('img[alt^="Avatar option"]').first();
        await expect(firstAvatarImg).toBeVisible({ timeout: 300000 });

        // 7. Select the first avatar
        const firstAvatarBtn = page.getByRole('button').filter({ has: firstAvatarImg }).first();
        await firstAvatarBtn.click();

        // 8. Voice Step
        console.log('Verifying voice assignment...');
        await expect(page.getByRole('button', { name: /Preview/i })).toBeVisible({ timeout: 15000 });
        
        // 9. Final Create
        console.log('Clicking final Create Character button');
        const finalCreateBtn = page.getByRole('button', { name: 'Create Character', exact: true });
        await expect(finalCreateBtn).toBeEnabled();
        await finalCreateBtn.click();

        // 10. Verify Hub redirect
        console.log('Waiting for Hub redirect...');
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 20000 });
        await expect(page.getByRole('heading', { name: name })).toBeVisible({ timeout: 30000 });
        console.log('CS-P03 Success!');
    });
    
    test('CS-P04: Create Pet / Fantasy / Object [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        const createBtn = page.getByRole('button').or(page.getByRole('heading')).filter({ hasText: /Create Your First Character|Create New|Add Character/i }).first();
        await expect(createBtn).toBeVisible({ timeout: 20000 });
        await createBtn.click();

        // 1. Enter Name
        const name = 'Sparky';
        console.log(`Entering name: ${name}`);
        await page.getByPlaceholder(/e.g., Grandma Rose, Uncle John/i).fill(name);

        // 2. Select "Pet" and "Dog"
        console.log('Selecting Pet and Dog');
        await page.getByRole('button', { name: 'Pet' }).click();
        await page.locator('button:has-text("Select...")').click();
        await page.getByRole('option', { name: 'Dog' }).click();

        // 3. Upload Photo
        console.log('Uploading photo...');
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.getByText(/Drop photos or click to upload/i).click();
        const fileChooser = await fileChooserPromise;
        const testImagePath = path.resolve(__dirname, '..', 'testdata', 'cat.jpg');
        await fileChooser.setFiles(testImagePath);

        // 4. Wait for AI to generate avatars
        console.log('Waiting for AI avatar generation...');
        const firstAvatarImg = page.locator('img[alt^="Avatar option"]').first();
        await expect(firstAvatarImg).toBeVisible({ timeout: 300000 });

        // 5. Select the first avatar
        const firstAvatarBtn = page.getByRole('button').filter({ has: firstAvatarImg }).first();
        await firstAvatarBtn.click();

        // 6. Voice Step
        console.log('Verifying voice assignment...');
        await expect(page.getByRole('button', { name: /Preview/i })).toBeVisible({ timeout: 15000 });
        
        // 7. Final Create
        const finalCreateBtn = page.getByRole('button', { name: 'Create Character', exact: true });
        await expect(finalCreateBtn).toBeEnabled();
        await finalCreateBtn.click();

        // 8. Verify Hub redirect
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 20000 });
        await expect(page.getByRole('heading', { name: name })).toBeVisible({ timeout: 30000 });
        console.log('CS-P04 Success!');
    });

    test('CS-P05: Custom Subtype creation [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        const createBtn = page.getByRole('button').or(page.getByRole('heading')).filter({ hasText: /Create Your First Character|Create New|Add Character/i }).first();
        await expect(createBtn).toBeVisible({ timeout: 20000 });
        await createBtn.click();

        // 1. Enter Name
        const name = 'Master Yoda';
        console.log(`Entering name: ${name}`);
        await page.getByPlaceholder(/e.g., Grandma Rose, Uncle John/i).fill(name);

        // 2. Select "Fantasy" and "Custom..."
        console.log('Selecting Fantasy and Other...');
        await page.getByRole('button', { name: 'Fantasy Character' }).click();
        await page.locator('button:has-text("Select...")').click();
        await page.getByRole('option', { name: /Other/i }).first().click();

        // 3. Enter Custom Type
        console.log('Entering custom type: Jedi Master');
        await page.getByPlaceholder(/e.g., Phoenix, Mermaid, Elf.../i).fill('Jedi Master');
        // 4. Upload Photo
        console.log('Uploading photo...');
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.getByText(/Drop photos or click to upload/i).click();
        const fileChooser = await fileChooserPromise;
        const testImagePath = path.resolve(__dirname, '..', 'testdata', 'cat.jpg');
        await fileChooser.setFiles(testImagePath);

        // 5. Wait for AI to generate avatars
        console.log('Waiting for AI avatar generation...');
        const firstAvatarImg = page.locator('img[alt^="Avatar option"]').first();
        await expect(firstAvatarImg).toBeVisible({ timeout: 300000 });

        // 6. Select an avatar
        const firstAvatarBtn = page.getByRole('button').filter({ has: firstAvatarImg }).first();
        await firstAvatarBtn.click();

        // 7. Voice Step
        console.log('Verifying voice assignment...');
        await expect(page.getByRole('button', { name: /Preview/i })).toBeVisible({ timeout: 15000 });
        
        // 8. Final Create
        const finalCreateBtn = page.getByRole('button', { name: 'Create Character', exact: true });
        await expect(finalCreateBtn).toBeEnabled();
        await finalCreateBtn.click();

        // 9. Verify Hub redirect
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 20000 });
        await expect(page.getByRole('heading', { name: name })).toBeVisible({ timeout: 30000 });
        console.log('CS-P05 Success!');
    });

    test('CS-P06: Child Association (Private) [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        const createBtn = page.getByRole('button').or(page.getByRole('heading')).filter({ hasText: /Create Your First Character|Create New|Add Character/i }).first();
        await expect(createBtn).toBeVisible({ timeout: 20000 });
        await createBtn.click();

        // 1. Enter Name
        const name = 'Leo ' + faker.string.alphanumeric(3);
        console.log(`Entering name: ${name}`);
        await page.getByPlaceholder(/e.g., Grandma Rose, Uncle John/i).fill(name);

        // 2. Select "Person" and "Best friend"
        console.log('Selecting Person and Best friend');
        await page.getByRole('button', { name: 'Person' }).click();
        await page.locator('button:has-text("Select...")').click();
        await page.getByRole('option', { name: 'Best friend' }).click();

        // 3. Make Private (Toggle off "Public Character")
        // The label is "Public Character (Share with community)", the control is a button with role="switch"
        console.log('Making character private');
        const publicToggle = page.getByRole('switch', { name: /Public Character/i });
        const isChecked = await publicToggle.getAttribute('aria-checked') === 'true';
        if (isChecked) {
            await publicToggle.click();
        }
        await expect(publicToggle).toHaveAttribute('aria-checked', 'false');

        // 4. Select Child (Who is this for?)
        console.log('Selecting child association');
        // Click the "Who is this for?" dropdown
        // The snapshot ref=e165 in a related test showed this label. Let's look for "Z" (user profile) or similar if needed, 
        // but here we expect a child picker.
        // Assuming it's a combobox or button with "Select child" or similar.
        const childPicker = page.getByRole('button', { name: /Select child|Who is this for/i }).or(page.getByText(/All Kids/i)).first();
        await childPicker.click();
        // Just pick the first child in the list
        await page.getByRole('option').first().click();

        // 5. Upload Photo
        console.log('Uploading photo...');
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.getByText(/Drop photos or click to upload/i).click();
        const fileChooser = await fileChooserPromise;
        const testImagePath = path.resolve(__dirname, '..', 'testdata', 'cat2.jpg');
        await fileChooser.setFiles(testImagePath);

        // 6. Wait for AI to generate avatars
        console.log('Waiting for AI avatar generation...');
        const firstAvatarImg = page.locator('img[alt^="Avatar option"]').first();
        await expect(firstAvatarImg).toBeVisible({ timeout: 300000 });

        // 7. Select the first avatar
        const firstAvatarBtn = page.getByRole('button').filter({ has: firstAvatarImg }).first();
        await firstAvatarBtn.click();

        // 8. Voice Step
        console.log('Verifying voice assignment...');
        await expect(page.getByRole('button', { name: /Preview/i })).toBeVisible({ timeout: 15000 });
        
        // 9. Final Create
        const finalCreateBtn = page.getByRole('button', { name: 'Create Character', exact: true });
        await expect(finalCreateBtn).toBeEnabled();
        await finalCreateBtn.click();

        // 10. Verify Hub redirect
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 20000 });
        await expect(page.getByRole('heading', { name: name })).toBeVisible({ timeout: 30000 });
        console.log('CS-P06 Success!');
    });

    test('CS-P07: Voice Selection [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        const createBtn = page.getByRole('button').or(page.getByRole('heading')).filter({ hasText: /Create Your First Character|Create New|Add Character/i }).first();
        await expect(createBtn).toBeVisible({ timeout: 20000 });
        await createBtn.click();

        // 1. Enter Name
        const name = 'Singing Bird';
        console.log(`Entering name: ${name}`);
        await page.getByPlaceholder(/e.g., Grandma Rose, Uncle John/i).fill(name);

        // 2. Select "Fantasy" and "Phoenix"
        console.log('Selecting Fantasy and Phoenix');
        await page.getByRole('button', { name: 'Fantasy Character' }).click();
        await page.locator('button:has-text("Select...")').click();
        await page.getByRole('option', { name: 'Phoenix' }).click();

        // 3. Upload Photo
        console.log('Uploading photo...');
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.getByText(/Drop photos or click to upload/i).click();
        const fileChooser = await fileChooserPromise;
        const testImagePath = path.resolve(__dirname, '..', 'testdata', 'cat.jpg');
        await fileChooser.setFiles(testImagePath);

        // 4. Wait for AI to generate avatars
        console.log('Waiting for AI avatar generation...');
        const firstAvatarImg = page.locator('img[alt^="Avatar option"]').first();
        await expect(firstAvatarImg).toBeVisible({ timeout: 300000 });

        // 5. Select the first avatar
        const firstAvatarBtn = page.getByRole('button').filter({ has: firstAvatarImg }).first();
        await firstAvatarBtn.click();

        // 6. Change Voice
        console.log('Changing voice');
        const changeVoiceBtn = page.getByRole('button', { name: /Change/i });
        await changeVoiceBtn.click();

        // Wait for voice selector (modal or section)
        // Adjust locator based on voice library component
        // Assuming there's a voice list or search
        console.log('Selecting a specific voice...');
        const specificVoice = page.getByText(/Silly|Narrator|Excited/i).first();
        await expect(specificVoice).toBeVisible({ timeout: 10000 });
        await specificVoice.click();
        
        // 7. Preview and Create
        await page.getByRole('button', { name: /Preview/i }).click();
        
        const finalCreateBtn = page.getByRole('button', { name: 'Create Character', exact: true });
        await expect(finalCreateBtn).toBeEnabled();
        await finalCreateBtn.click();

        // 8. Verify Hub redirect
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 20000 });
        await expect(page.getByRole('heading', { name: name })).toBeVisible({ timeout: 30000 });
        console.log('CS-P07 Success!');
    });

    test('CS-P08: Hub Filtering & Search [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        // 1. Search for "Sparky"
        console.log('Searching for Sparky');
        const searchInput = page.getByPlaceholder(/Search characters/i);
        await searchInput.fill('Sparky');
        await expect(page.getByRole('heading', { name: 'Sparky' })).toBeVisible({ timeout: 10000 });

        // 2. Clear Search
        await searchInput.fill('');
        await page.keyboard.press('Enter');

        // 3. Filter by "Person"
        console.log('Filtering by Person');
        const filterBtn = page.getByRole('button', { name: /Filter|All Types/i });
        await filterBtn.click();
        await page.getByRole('option', { name: 'Person' }).click();
        
        // Verify a person (from previous runs or default) is visible
        // We can't be 100% sure which one is there, but we check for any Person card if possible
        // or just verify the heading changes/remains.
        // Actually, let's just check that Sparky is NOT visible if the filter works.
        await expect(page.getByRole('heading', { name: 'Sparky' })).not.toBeVisible({ timeout: 5000 });

        // 4. Filter by "Pet"
        console.log('Filtering by Pet');
        await filterBtn.click();
        await page.getByRole('option', { name: 'Pet' }).click();
        await expect(page.getByRole('heading', { name: 'Sparky' })).toBeVisible({ timeout: 10000 });

        console.log('CS-P08 Success!');
    });

    test('CS-P09: Edit Character [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        const originalName = 'Sparky';
        const updatedName = 'Sparky the Hero';

        console.log(`Editing character: ${originalName}`);
        
        // 1. Locate character card and hover to show actions
        const card = page.locator('div.group').filter({ has: page.getByRole('heading', { name: originalName }) });
        await expect(card).toBeVisible({ timeout: 15000 });
        console.log('Hovering over card...');
        await card.scrollIntoViewIfNeeded();
        await card.hover();

        // 2. Click Edit button (overlay)
        // Wait for the button to be visible as it's hidden by default
        console.log('Clicking Edit button...');
        const editBtn = card.locator('button').filter({ has: page.locator('svg.lucide-edit') }).or(card.locator('button').nth(0));
        await expect(editBtn).toBeVisible({ timeout: 5000 });
        await editBtn.click();

        // 3. Change Name
        console.log(`Updating name to: ${updatedName}`);
        const nameInput = page.locator('#name');
        await expect(nameInput).toBeVisible();
        await nameInput.fill(updatedName);

        // 4. Save
        const saveBtn = page.getByRole('button', { name: 'Save Changes' });
        await expect(saveBtn).toBeEnabled();
        await saveBtn.click();

        // 5. Verify Hub update
        await expect(page).toHaveURL(/.*\/dashboard\/characters/, { timeout: 20000 });
        await expect(page.getByRole('heading', { name: updatedName })).toBeVisible({ timeout: 30000 });
        console.log('CS-P09 Success!');
    });

    test('CS-P10: Delete Character [Positive Flow]', async ({ page }) => {
        await page.waitForLoadState('networkidle');

        const nameToDelete = 'Sparky the Hero';
        console.log(`Deleting character: ${nameToDelete}`);

        // 1. Locate character card and hover
        const card = page.locator('div.group').filter({ has: page.getByRole('heading', { name: nameToDelete }) });
        await expect(card).toBeVisible({ timeout: 15000 });
        console.log('Hovering over card...');
        await card.scrollIntoViewIfNeeded();
        await card.hover();

        // 2. Click Delete button (overlay)
        console.log('Clicking Delete button...');
        const deleteBtn = card.locator('button').filter({ has: page.locator('svg.lucide-trash-2') }).or(card.locator('button').nth(1));
        await expect(deleteBtn).toBeVisible({ timeout: 5000 });
        await deleteBtn.click();

        // 3. Confirm in AlertDialog
        console.log('Confirming deletion in dialog');
        const confirmBtn = page.getByRole('button', { name: 'Delete', exact: true });
        await expect(confirmBtn).toBeVisible();
        await confirmBtn.click();

        // 4. Verify GONE
        await expect(page.getByRole('heading', { name: nameToDelete })).not.toBeVisible({ timeout: 20000 });
        console.log('CS-P10 Success!');
    });
});
