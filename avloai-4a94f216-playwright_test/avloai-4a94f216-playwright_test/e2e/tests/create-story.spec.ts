import { test, expect } from '@playwright/test';

test.describe('Create Story Flow Validation (Virtual PRD)', () => {
  // Extremely high global timeout for this test suite (7 minutes) due to AI generation times
  test.describe.configure({ timeout: 420000 });
  const baseUrl = process.env.BASE_URL as string;
  const startUrl = process.env.START_URL as string;
  const userEmail = process.env.TEST_USER_EMAIL as string;
  const userPass = process.env.TEST_USER_PASSWORD as string;

  const loginUser = async (page: any) => {
    // Bypass privacy cookie popups automatically by setting local storage before page loads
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
    const desktopSignInBtn = page.locator('.hidden.md\\:flex button').filter({ hasText: 'Sign In' });
    await desktopSignInBtn.click();
    
    // Use the robust locators we fixed in signin.spec.ts once the accordion is open
    await page.locator('#signin-email').fill(userEmail);
    await page.locator('#signin-password').fill(userPass);
    const submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Sign In', exact: true });
    await submitBtn.click();
    
    // Ensure we actually landed on dashboard
    await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 15000 });
  };

  test('CS-M01: Create default Adventure story with typed prompt [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Navigate to Create Story via Top Nav Popover
    // The "+ Create" button uses SVGs for the icons, not literal text characters, so we just look for the button named "Create" inside the banner (header)
    await page.getByRole('banner').getByRole('button', { name: 'Create' }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();
    await expect(page.getByRole('heading', { name: /Create an Adventure|Create a Bedtime|Create a Learning/i })).toBeVisible();

    // 2. Ensure context is Adventure
    await page.getByRole('button', { name: /Adventure/i }).click();

    // 3. Select Age Group (Fallback if no profile is auto-selected)
    const ageSelector = page.getByRole('combobox');
    if (await ageSelector.isVisible()) {
      await ageSelector.click();
      await page.getByRole('option', { name: 'Age 5' }).click();
    }

    // 4. Fill the prompt
    await page.locator('textarea').fill('A brave space dog exploring a planet made entirely of bouncing tennis balls.');

    // 5. Submit
    const createBtn = page.getByRole('button', { name: /Create Story/i });
    await createBtn.click();

    // 6. Verify silent background redirect to the storybook viewer
    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/.*/, { timeout: 15000 });

    // 7. Wait for background generation completion (up to 5 minutes max)
    // When generation completes, the polling stops and the reader UI renders.
    // The play button or a specific reading view is a good indicator.
    const readerIndicator = page.getByRole('button', { name: 'Share' }).or(page.getByText('The End', { exact: true }));
    await expect(readerIndicator.first()).toBeVisible({ timeout: 300000 }); // 5 min wait
  });

  test('CS-M02: Create Bedtime story using Surprise Me [Positive Flow]', async ({ page }) => {
    await loginUser(page);
    
    // The "+ Create" button uses SVGs for the icons, not literal text characters, so we just look for the button named "Create" inside the banner (header)
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();

    // Change context to Bedtime
    await page.getByRole('button', { name: /Bedtime/i }).click();
    await expect(page.getByRole('heading', { name: 'Create a Bedtime Story' })).toBeVisible();

    const ageSelector = page.getByRole('combobox');
    if (await ageSelector.isVisible()) {
      await ageSelector.click();
      await page.getByRole('option', { name: 'Age 3' }).click();
    }

    // Use Surprise Me
    await page.getByRole('button', { name: /Surprise Me/i }).click();

    // Verify prompt is auto-filled (Wait for Edge Function to return)
    const promptInput = page.locator('textarea');
    await expect(promptInput).not.toBeEmpty({ timeout: 15000 });

    const createBtn = page.getByRole('button', { name: /Create Story/i });
    await createBtn.click();

    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/.*/, { timeout: 30000 });
    
    const readerIndicator = page.getByRole('button', { name: 'Share' }).or(page.getByText('The End', { exact: true }));
    await expect(readerIndicator.first()).toBeVisible({ timeout: 300000 });
  });

  test('CS-M03: Create Learning story using an existing Child Profile [Positive Flow]', async ({ page }) => {
    await loginUser(page);
    
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();

    await page.getByRole('button', { name: /Learning/i }).click();

    // If a child profile named "Imran" exists, click it
    const childProfileCard = page.getByText('Alexis', { exact: true });
    if (await childProfileCard.isVisible()) {
        await childProfileCard.click();
    } else {
        // Fallback to standard age selector if no children exist in test DB
        const ageSelector = page.getByRole('combobox');
        if (await ageSelector.isVisible()) {
            await ageSelector.click();
            await page.getByRole('option', { name: 'Age 6' }).click();
        }
    }

    await page.locator('textarea').fill('Learning how to share toys with friends at the park.');

    const createBtn = page.getByRole('button', { name: /Create Story/i });
    await createBtn.click();

    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/.*/, { timeout: 15000 });
    
    const readerIndicator = page.getByRole('button', { name: 'Share' }).or(page.getByText('The End', { exact: true }));
    await expect(readerIndicator.first()).toBeVisible({ timeout: 300000 });
  });

  test('CS-M04: Prevent submission without a prompt [Negative Flow]', async ({ page }) => {
    await loginUser(page);
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();

    const ageSelector = page.getByRole('combobox');
    if (await ageSelector.isVisible()) {
      await ageSelector.click();
      await page.getByRole('option', { name: 'Age 4' }).click();
    }

    // Leave the prompt completely empty
    await page.locator('textarea').fill('');

    const createBtn = page.getByRole('button', { name: /Create Story/i });
    
    // The button should be disabled because the form is invalid (empty prompt)
    await expect(createBtn).toBeDisabled();
    
    // We should NOT be redirected
    await expect(page).not.toHaveURL(/.*\/dashboard\/storybook\/.*/);
  });

  test('CS-M05: Prevent unauthenticated access [Negative Flow]', async ({ page }) => {
    // Attempt to brute-force route directly as anon user
    await page.goto(`${baseUrl}/dashboard/create-story`);

    // The router middleware should instantly kick out the user
    await expect(page).not.toHaveURL(/.*\/dashboard\/create-story/, { timeout: 30000 });
    // Expect fallback to Signin or Homescreen
    await expect(page.url()).toMatch(/.*(\/signin|\?_vercel_share=)/);
  });

  test('CS-M06: Language Variation [Edge Case]', async ({ page }) => {
    await loginUser(page);
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();

    // Change Language from English (Default) to Spanish via the LanguagePills module
    // The LanguagePills component renders a scrollable list of buttons
    const spanishLanguageBtn = page.getByRole('button', { name: 'Spanish' });
    if (await spanishLanguageBtn.isVisible()) {
        await spanishLanguageBtn.click();
    }

    await page.locator('textarea').fill('Un perro valiente explora el océano en un submarino amarillo.');

    const createBtn = page.getByRole('button', { name: /Create Story/i });
    await createBtn.click();

    // Verify the AI routing handoff
    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/.*/, { timeout: 30000 });
    
    // In CI edge-cases, we can skip the 5 minute wait if we just want to prove the payload was correctly formatted and accepted by the Edge Function router.
  });

  test('CS-M07: Language Variation - Hindi [Edge Case]', async ({ page }) => {
    await loginUser(page);
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();

    // Change Language from English (Default) to Hindi via the LanguagePills module
    const hindiLanguageBtn = page.getByRole('button', { name: 'Hindi' });
    if (await hindiLanguageBtn.isVisible()) {
        await hindiLanguageBtn.click();
    }

    await page.locator('textarea').fill('एक बहादुर कुत्ता जो जादुई जंगल की खोज कर रहा है।');

    const createBtn = page.getByRole('button', { name: /Create Story/i });
    await createBtn.click();

    // Verify the AI routing handoff
    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/.*/, { timeout: 30000 });
  });

  test('CS-M08: Verify story content language - Hindi [Positive Flow]', async ({ page }) => {
    await loginUser(page);
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();

    // Change Language from English (Default) to Hindi via the LanguagePills module
    const hindiLanguageBtn = page.getByRole('button').filter({ hasText: 'Hindi' });
    await expect(hindiLanguageBtn.first()).toBeVisible({ timeout: 15000 });
    await hindiLanguageBtn.first().click();

    // Fill prompt and enforce Hindi strictly, preventing AI from overriding into English
    await page.locator('textarea').fill('एक बहादुर कुत्ता जो जादुई जंगल की खोज कर रहा है। (Please write the entire story in Hindi language)');

    const createBtn = page.getByRole('button', { name: /Create Story/i });
    await createBtn.click();

    // Verify the AI routing handoff
    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/.*/, { timeout: 30000 });

    // Wait for background generation completion (up to 5 minutes max)
    const readerIndicator = page.getByRole('button', { name: 'Share' }).or(page.getByText('The End', { exact: true }));
    await expect(readerIndicator.first()).toBeVisible({ timeout: 300000 });

    // Verification: Check if the story content contains Hindi characters
    await page.waitForTimeout(2000); // Give the DOM slightly more time to mount text fully
    const pageContent = await page.innerText('body');
    
    // Hindi Unicode range: \u0900-\u097F
    const hindiRegex = /[\u0900-\u097F]/;
    expect(hindiRegex.test(pageContent)).toBeTruthy();
  });

  test('CS-M09: Create story with Voice Clone selected [Positive Flow]', async ({ page }) => {
    await loginUser(page);
    
    // 1. Navigate to Create Story
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();
    await expect(page.getByRole('heading', { name: /Create an Adventure|Create a Bedtime|Create a Learning/i })).toBeVisible();

    // 2. We need a voice to select, first ensure "Use My Voice Clone" toggle section is visible
    const useVoiceCloneSection = page.locator('div').filter({ hasText: 'Use My Voice Clone' }).first();
    await expect(useVoiceCloneSection).toBeVisible({ timeout: 15000 });

    // Click the toggle to enable custom voices
    const voiceSwitch = useVoiceCloneSection.locator('button[role="switch"]');
    await expect(voiceSwitch).toBeVisible();
    
    // Check if it's already checked to avoid unchecking
    const isChecked = await voiceSwitch.getAttribute('aria-checked');
    if (isChecked !== 'true') {
      await voiceSwitch.click({ force: true });
    }

    // Wait for the clone list to expand and show "Your voice" subtitle
    const yourVoiceLabel = page.getByText('Your voice').first();
    await expect(yourVoiceLabel).toBeVisible({ timeout: 5000 });

    // Select the first cloned voice available
    const firstCloneBtn = page.locator('p').filter({ hasText: 'Your voice' }).first().locator('..').locator('..');
    await firstCloneBtn.click({ force: true });
    
    // Verify it got selected (the parent button gets border-primary)
    await expect(firstCloneBtn).toHaveClass(/border-primary/);

    // 3. Fill the prompt
    await page.locator('textarea').fill('A magical cat that can change colors and loves playing with yarn.');

    // 4. Submit
    const createBtn = page.getByRole('button', { name: /Create Story/i });
    await expect(createBtn).toBeEnabled();
    await createBtn.click();

    // 5. Verify silent background redirect to the storybook viewer
    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/.*/, { timeout: 15000 });

    // 6. Wait for background generation completion (up to 5 minutes max)
    const readerIndicator = page.getByRole('button', { name: 'Share' }).or(page.getByText('The End', { exact: true }));
    await expect(readerIndicator.first()).toBeVisible({ timeout: 300000 }); // 5 min wait
  });

  test('CS-M10: Verify Story Player Controls (Play/Pause, Navigation, Mute/Volume) [Positive Flow]', async ({ page }) => {
    await loginUser(page);
    await page.waitForTimeout(5000)
    // 1. Navigate to the library section (storybooks)
    await page.goto(`${baseUrl}/dashboard/storybooks`);
    // Click on the first valid story card (story cards are rendered as <button className="group">)
    const storyCard = page.locator('button.group').first();
    await storyCard.waitFor({ state: 'visible', timeout: 15000 });
    await storyCard.click();

    // Verify we navigated to the actual storybook viewer, not the creation page
    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/[A-Za-z0-9_-]+/, { timeout: 15000 });

    // 2. Wait for the player to load
    const nextBtn = page.locator('button[title="Next page"]').first();
    await expect(nextBtn).toBeVisible({ timeout: 30000 });

    // 3. Test Navigation (Next)
    await nextBtn.click();

    // 4. Test Play/Pause & Volume (Conditional on Audio existing)
    const playPauseBtn = page.locator('button').filter({ has: page.locator('svg.lucide-play, svg.lucide-pause') }).first();
    const narrationUnavailable = page.getByText('Narration unavailable');

    // Wait for EITHER the playback controls OR the unavailable text
    await expect(playPauseBtn.or(narrationUnavailable).first()).toBeVisible({ timeout: 15000 });

    if (await playPauseBtn.isVisible()) {
        // First, guarantee it's paused so it doesn't auto-advance while we test other controls
        const initialIsPlaying = await page.locator('svg.lucide-pause').first().isVisible();
        if (initialIsPlaying) {
            await playPauseBtn.click();
            await expect(page.locator('svg.lucide-play').first()).toBeVisible();
        }

        // 2. Test Mute/Unmute (Voice/Narration)
        // Using a partial match for 'volume' to be resilient to dash naming differences
        const muteVoiceBtn = page.locator('button').filter({ 
            has: page.locator('svg[class*="volume"]') 
        }).first();
        
        await expect(muteVoiceBtn).toBeVisible({ timeout: 10000 });
        await muteVoiceBtn.scrollIntoViewIfNeeded();
        
        // Check if currently muted by looking for 'x' in the volume icon class
        const initialIsMuted = await page.locator('svg[class*="volume"][class*="x"]').first().isVisible();
        
        await muteVoiceBtn.click();
        
        // Assert the state toggled (we expect the OTHER icon to be visible now)
        if (initialIsMuted) {
            // Should now show the non-x volume icon
            await expect(page.locator('svg[class*="volume"]:not([class*="x"])').first()).toBeVisible({ timeout: 10000 });
        } else {
            // Should now show the x volume icon
            await expect(page.locator('svg[class*="volume"][class*="x"]').first()).toBeVisible({ timeout: 10000 });
        }

        // 6. Test Narration Volume Slider
        const narrationSlider = page.locator('span[role="slider"]').first();
        if (await narrationSlider.isVisible()) {
            await narrationSlider.scrollIntoViewIfNeeded();
            const box = await narrationSlider.boundingBox();
            if (box) {
                await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
                await page.mouse.down();
                await page.mouse.move(box.x + box.width, box.y + box.height / 2);
                await page.mouse.up();
                
                const newVal = await narrationSlider.getAttribute('aria-valuenow');
                expect(Number(newVal)).toBeGreaterThan(0);
            }
        }

        // Finally, resume playback if it was paused
        if (await page.locator('svg.lucide-play').first().isVisible()) {
            await playPauseBtn.click();
            await expect(page.locator('svg.lucide-pause').first()).toBeVisible({ timeout: 5000 });
        }
    }
  });
  
  test('CS-M11: Create and Delete Story [Positive Flow]', async ({ page }) => {
    await loginUser(page);
    
    // 1. Create a Magic Story (using Surprise Me)
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();
    await page.getByRole('button', { name: /Bedtime/i }).click();

    const ageSelector = page.getByRole('combobox');
    if (await ageSelector.isVisible()) {
      await ageSelector.click();
      await page.getByRole('option', { name: 'Age 3' }).click();
    }

    await page.getByRole('button', { name: /Surprise Me/i }).click();
    const promptInput = page.locator('textarea');
    await expect(promptInput).not.toBeEmpty({ timeout: 15000 });

    const createBtn = page.getByRole('button', { name: /Create Story/i });
    await createBtn.click();

    // 2. Wait for generation to complete
    await expect(page).toHaveURL(/.*\/dashboard\/storybook\/.*/, { timeout: 30000 });
    
    const readerIndicator = page.getByRole('button', { name: 'Share' }).or(page.getByText('The End', { exact: true }));
    await expect(readerIndicator.first()).toBeVisible({ timeout: 400000 });

    // 3. Capture the Title
    const storyTitle = await page.locator('h1').first().textContent();
    const cleanTitle = storyTitle?.trim();
    console.log(`Created story with title: ${cleanTitle}`);

    // 4. Delete the Story
    // Handle the browser confirmation dialog
    page.on('dialog', dialog => dialog.accept());
    
    const deleteBtn = page.locator('button').filter({ has: page.locator('svg.lucide-trash2') }).first();
    await expect(deleteBtn).toBeVisible({ timeout: 15000 });
    await deleteBtn.click();

    // 5. Verify redirection to Library
    await expect(page).toHaveURL(/.*\/dashboard\/storybooks/, { timeout: 30000 });

    // 6. Verify story is GONE from Library
    if (cleanTitle) {
      await expect(page.getByText(cleanTitle, { exact: true })).not.toBeVisible({ timeout: 30000 });
    }
  });

});
