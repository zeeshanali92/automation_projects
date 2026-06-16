import { test, expect } from '@playwright/test';

// Increase timeout for this suite as voice cloning/recording takes time
test.describe.configure({ timeout: 120000, mode: 'serial' });

test.describe('Voice Clone Feature Validation', () => {
  const userEmail = process.env.TEST_USER_EMAIL as string;
  const userPass = process.env.TEST_USER_PASSWORD as string;
  const startUrl = process.env.START_URL as string;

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
    
    // Support both direct Sign In buttons and ones inside dropdowns
    const signInBtn = page.getByRole('button', { name: /Sign In/i }).first();
    await signInBtn.click();
    
    // Explicitly scope to dialog as per snapshot
    const dialog = page.getByRole('dialog');
    await dialog.locator('#signin-email').fill(userEmail);
    await dialog.locator('#signin-password').fill(userPass);
    const submitBtn = dialog.getByRole('button', { name: 'Sign In', exact: true });
    await submitBtn.click();
    
    await expect(page).toHaveURL(/.*\/dashboard/, { timeout: 20000 });
  };

  test('VC-01: Quick Voice Clone [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Navigate to Voices dashboard
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Voice Clones' }).click();
    await expect(page).toHaveURL(/.*\/dashboard\/voices/);
    await page.waitForTimeout(3000)

    // 2. Open Clone Voice Dialog
    const cloneBtn = page.getByRole('button', { name: /Clone Voice|Clone Your First Voice/i });
    await expect(cloneBtn).toBeVisible();
    await cloneBtn.click();
    await expect(page.getByRole('heading', { name: /Clone Your Voice/i })).toBeVisible();

    // 3. Fill details
    const voiceName = `Test Voice ${Date.now()}`;
    await page.locator('#voice-name').fill(voiceName);
    
    // Ensure "Quick Clone" is selected (it should be by default)
    const quickCloneOption = page.getByText('Quick Clone', { exact: true });
    await quickCloneOption.click();

    // 4. Start Recording flow
    const startRecordingBtn = page.getByRole('button', { name: /Start Recording/i });
    await expect(startRecordingBtn).toBeVisible();
    await startRecordingBtn.click();

    // 5. Wait for countdown (3, 2, 1) and recording state
    await expect(page.getByText('Recording...')).toBeVisible({ timeout: 10000 });

    // 6. Monitor recording time (need at least 30s)
    // We wait 32 seconds to ensure we cross the 30s threshold
    await page.waitForTimeout(32000); 
    
    const stopRecordingBtn = page.getByRole('button', { name: /Stop Recording/i });
    await expect(stopRecordingBtn).toBeVisible();
    await stopRecordingBtn.click();

    // 7. Click "Clone Voice" button in dialog
    const dialog = page.getByRole('dialog');
    const submitBtn = dialog.getByRole('button', { name: 'Clone Voice', exact: true });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    // 8. Wait for dialog to disappear (indicates success)
    await expect(dialog).not.toBeVisible({ timeout: 60000 });

    // 9. Verify success (Success toast + item in list)
    // We look for the voice name in the list. The list should update after the dialog closes.
    await expect(page.getByText(voiceName)).toBeVisible({ timeout: 30000 });
  });

  test('VC-02: Studio Voice Clone [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Navigate to Voices dashboard
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Voice Clones' }).click();
    await expect(page).toHaveURL(/.*\/dashboard\/voices/);
        await page.waitForTimeout(3000)

    // 2. Open Clone Voice Dialog
    const cloneBtn = page.getByRole('button', { name: /Clone Voice|Clone Your First Voice/i });
    await expect(cloneBtn).toBeVisible();
    await cloneBtn.click();
    await expect(page.getByRole('heading', { name: /Clone Your Voice/i })).toBeVisible();

    // 3. Fill details
    const voiceName = `Studio Voice ${Date.now()}`;
    await page.locator('#voice-name').fill(voiceName);
    
    // Select "Studio Quality"
    const studioCloneOption = page.getByText('Studio Quality', { exact: true });
    await studioCloneOption.click();

    // 4. Start Recording flow
    const startRecordingBtn = page.getByRole('button', { name: /Start Recording/i });
    await expect(startRecordingBtn).toBeVisible();
    await startRecordingBtn.click();

    // 5. Wait for countdown (3, 2, 1) and recording state
    await expect(page.getByText('Recording...')).toBeVisible({ timeout: 10000 });

    // 6. Monitor recording time (need at least 30s)
    // We wait 32 seconds to cross the 30s threshold
    await page.waitForTimeout(32000);
    
    const stopRecordingBtn = page.getByRole('button', { name: /Stop Recording/i });
    await expect(stopRecordingBtn).toBeVisible();
    await stopRecordingBtn.click();

    // 7. Click "Clone Voice" button in dialog
    const dialog = page.getByRole('dialog');
    const submitBtn = dialog.getByRole('button', { name: 'Clone Voice', exact: true });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    // 8. Wait for dialog to disappear (indicates success)
    await expect(dialog).not.toBeVisible({ timeout: 60000 });

    // 9. Verify success (Success toast + item in list)
    await expect(page.getByText(voiceName)).toBeVisible({ timeout: 30000 });
  });

  test('VC-03: Voice Preview [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Navigate to Voices dashboard
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Voice Clones' }).click();
    await expect(page).toHaveURL(/.*\/dashboard\/voices/);
    await page.waitForTimeout(3000)

    // 2. Check if a voice exists, if not, wait for UI to load
    // The voices are loaded async. We wait for either a voice card or the "No voice clones yet" message.
    await expect(page.locator('.lucide-mic').first()).toBeVisible({ timeout: 15000 });

    const noVoicesMessage = page.getByText('No voice clones yet');
    
    // If there are no voices, we'll create a quick one first
    if (await noVoicesMessage.isVisible()) {
      const cloneBtn = page.getByRole('button', { name: 'Clone Your First Voice' });
      await cloneBtn.click();
      
      const voiceName = `Preview Test Voice ${Date.now()}`;
      await page.locator('#voice-name').fill(voiceName);
      
      const quickCloneOption = page.getByText('Quick Clone', { exact: true });
      await quickCloneOption.click();

      const startRecordingBtn = page.getByRole('button', { name: /Start Recording/i });
      await startRecordingBtn.click();
      await page.waitForTimeout(32000); 
      
      const stopRecordingBtn = page.getByRole('button', { name: /Stop Recording/i });
      await stopRecordingBtn.click();

      const dialog = page.getByRole('dialog');
      const submitBtn = dialog.getByRole('button', { name: 'Clone Voice', exact: true });
      await submitBtn.click();

      await expect(dialog).not.toBeVisible({ timeout: 60000 });
      await expect(page.getByText(voiceName)).toBeVisible({ timeout: 30000 });
    }

    // 3. Now we have at least one voice. Find the first Play button.
    // The play button contains the .lucide-play icon.
    // However, it could be loading, so we wait for the first button that has the lucide-play icon.
    const playBtn = page.locator('button:has(svg.lucide-play)').first();
    
    // In case the backend hasn't finished processing the voice yet, it might not have a play button.
    // We'll wait until it appears.
    await expect(playBtn).toBeVisible({ timeout: 30000 });

    // 4. Click play using forced click as it might be an icon button without clear boundaries in some resolutions
    await playBtn.click({ force: true });

    // 5. Verify the button changes to a Pause button
    const pauseBtn = page.locator('button:has(svg.lucide-pause)').first();
    await expect(pauseBtn).toBeVisible({ timeout: 20000 }); // It has to fetch audio, might take time
  });

  test('VC-04: Voice Selection [Positive Flow]', async ({ page }) => {
    await loginUser(page);

    // 1. Navigate to Create Story
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Create a Story' }).click();
    await expect(page).toHaveURL(/.*\/dashboard\/stories\/create/);
    await page.waitForTimeout(3000)

    // 2. We need a voice to select, assuming there's at least one from previous tests
    // Alternatively, we look for the "Use My Voice Clone" toggle section
    const useVoiceCloneSection = page.locator('div').filter({ hasText: 'Use My Voice Clone' }).first();
    await expect(useVoiceCloneSection).toBeVisible({ timeout: 15000 });

    // Click the toggle to enable custom voices
    // We target the switch specifically since the div click might be intercepted in tests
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

    // 3. Select the first cloned voice available
    const firstCloneBtn = page.locator('p').filter({ hasText: 'Your voice' }).first().locator('..').locator('..');
    const voiceName = await firstCloneBtn.locator('p.truncate').innerText();
    await firstCloneBtn.click({ force: true });

    // Verify it got selected (the parent button gets border-primary)
    await expect(firstCloneBtn).toHaveClass(/border-primary/);
    console.log(`Successfully selected voice: ${voiceName}`);
  });

  test('VC-05: Delete Voice Clone [Positive Flow]', async ({ page }) => {
    await loginUser(page);
    await page.waitForTimeout(3000)

    // 1. Navigate to Voices dashboard
    await page.getByRole('banner').getByRole('button', { name: 'Create', exact: true }).click();
    await page.getByRole('link', { name: 'Voice Clones' }).click();
    // 2. Wait for voices to load
    // We wait for the "Voice Clones" heading and then look for voice cards
    await expect(page.getByRole('heading', { name: 'Voice Clones' })).toBeVisible({ timeout: 15000 });

    // The voices are loaded async. We wait for at least one card containing an h3 (voice name)
    const firstVoiceCard = page.locator('div.flex.items-start:has(h3)').first();
    await expect(firstVoiceCard).toBeVisible({ timeout: 15000 });

    // Get the name of the voice we are about to delete
    const voiceNameToDelete = await firstVoiceCard.locator('h3').innerText();
    console.log(`Attempting to delete voice: ${voiceNameToDelete}`);

    // 3. Click Delete (the last button in the card's actions group is always Delete)
    // There can be 1 (Delete) or 2 (Play, Delete) buttons
    const deleteBtn = firstVoiceCard.locator('button').last();
    await expect(deleteBtn).toBeVisible();
    await deleteBtn.click();

    // 4. Verify the voice is removed from the UI
    // Note: The UI updates after query invalidation.
    await expect(page.getByText(voiceNameToDelete, { exact: true })).not.toBeVisible({ timeout: 15000 });
  });
});

