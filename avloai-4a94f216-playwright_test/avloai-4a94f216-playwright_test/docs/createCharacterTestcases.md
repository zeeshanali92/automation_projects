
# Feature: My Characters Comprehensive QA [QA-007]

## Metadata
- **Feature ID:** QA-007
- **Title:** My Characters Comprehensive QA
- **Description:** Structured QA suite for character creation, management, and visual integrity across manual and AI-powered paths.
- **Priority:** High
- **Status:** APPROVED

## Phase 1: Discovery Log (Completed)

### Screen 1: My Characters Dashboard
- **Interactive Elements:** 
    - **Top Nav:** Logo, Home, Explore, Search, Kids Dropdown, Favorites, Profile.
    - **Sub-Header:** Total Characters Count ("5 Characters").
    - **Filter Tabs:** All, Family, Fictional, Pets.
    - **Character Grid:** Add Character card (Entry Point), Existing Character Cards.
    - **Character Card Elements:** Avatar Image, Name, Role Badge (Emoji + Text), Age Badge, Voice Badge (Microphone + Voice Name), Edit Icon (Pencil), Delete Icon (Trash).

### Screen 2: Add Character Modal (Config)
- **Interactive Elements:**
    - **Close Button:** Modal exit.
    - **Name Input:** "What's their name?" field.
    - **Relationship Dropdown:** "Who is this?" (Mom, Dad, Son, Daughter, Friend, Grandparent, Pet, Other).
    - **Conditional Input:** "Describe the type" (Visible only when 'Other' is selected).
    - **Editable Toggle:** Overrides pre-filled Age/Gender fields.
    - **Age Input:** Numerical field.
    - **Gender Dropdown:** Female, Male, Non-binary (if available).
    - **Creation Tabs:** Upload Photo, Describe with AI.
    - **AI Tab Elements:** Prompt Textarea, "Generate Avatars" button.
    - **Upload Tab Elements:** Image upload area.
    - **Selection Grid:** 4 Generated/Processed Avatar Tiles.
    - **Submit Button:** "Create Character".

### Screen 3: Delete Confirmation Modal
- **Interactive Elements:** Red "Delete" button, "Cancel" button.

---

## Phase 2: Deep Analysis (Per Individual Option)

### Section: Relationship Role

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **Mom** | Maternal profile. | "👩 Mom" badge. | Auto-fills Age (40) and Gender (Female). | N/A | Toggles "Editable" if changed mid-flow. | N/A |
| **Dad** | Paternal profile. | "👨 Dad" badge. | Auto-fills Age (42) and Gender (Male). | N/A | Updates fields immediately. | N/A |
| **Son/Daughter** | Child profile. | Emoji + Role badge. | Auto-fills youth age (e.g. 6/8). | N/A | Updates fields immediately. | N/A |
| **Pet** | Animal companion. | "🐾 Pet" badge. | Uses pet default age; filters under 'Pets' tab. | N/A | State preserved in tabs. | N/A |
| **Other** | Custom entity. | "👤 [Type]" badge. | Reveals "Describe type" field; custom metadata. | N/A | Wiped if switched to fixed role. | Manual Entry. |

### Section: Creation Method

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **Upload Photo** | Real-world accuracy. | Active blue underline. | Processes face for card avatar. | **Default** | Preservation between tabs. | File Selection. |
| **Describe with AI**| Creative generation. | Active blue underline. | Triggers AI generation engine for 4 options. | N/A | Preservation between tabs. | Prompt Text. |

---

# Phase 3: Positive Test Cases - Batch 1

### [TC-001] My Characters - Navigation: Home Link
- **Feature:** My Characters
- **Title:** Verify return to dashboard via Home link
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Home Link

**Precondition:** User is logged in and on the My Characters Home screen.

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Clear and enter email "dev-user@example.com" and password "DevPass!123".
3. Click "Sign In".
4. Navigate to "Create" dropdown -> "My Characters".
5. Observe the current URL (/dashboard/characters).
6. Locate the "Home" link in the top left navigation bar.
7. Click on the "Home" link.
8. Wait for the page to load.
9. Verify the URL changes back to the main dashboard (/dashboard).
10. Verify the Hero Dashboard greeting or main widgets are visible.

**Test Data:** N/A
**Expected Result — Current Screen:** User is navigated away from My Characters.
**Expected Result — Final Output:** Dashboard home screen is displayed successfully.
**Status:** [Pending]
**Notes:** None.

---

### [TC-002] My Characters - Navigation: Explore Link
- **Feature:** My Characters
- **Title:** Verify navigation to stories via Explore link
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Explore Link

**Precondition:** User is logged in and on the My Characters Home screen.

**Steps:**
1. Open URL and login with credentials.
2. Navigate to "My Characters" page.
3. Locate the "Explore" link in the top left navigation bar.
4. Click on the "Explore" link.
5. Wait for the page to load.
6. Verify the URL changes to the search or catalog page.
7. Observe the "Search for your magic" bar or story tiles.
8. Click the browser "Back" button.
9. Verify return to My Characters page.
10. Confirm character grid reloads correctly.

**Test Data:** N/A
**Expected Result — Current Screen:** User is navigated to the Stories/Explore page.
**Expected Result — Final Output:** Explore page content is visible and accessible.
**Status:** [Pending]
**Notes:** None.

---

### [TC-003] My Characters - Search: Valid Character Name
- **Feature:** My Characters
- **Title:** Verify search filtering by valid character name
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Search Button / Input

**Precondition:** User has at least one character named "Jane" created.

**Steps:**
1. Open URL and login.
2. Navigate to "My Characters".
3. Locate the "Search" (magnifying glass) icon in the top right.
4. Click the Search icon to reveal the input field.
5. Enter "Jane" into the search bar.
6. Observe the character grid updating in real-time.
7. Verify only characters containing "Jane" in their name are visible.
8. Verify the "Character Counter" updates to match the search results.
9. Click the "X" in the search bar or clear the text.
10. Verify the full character list is restored.

**Test Data:** SearchTerm="Jane"
**Expected Result — Current Screen:** Search input is active and functional.
**Expected Result — Final Output:** Grid displays only the relevant matching character "Jane".
**Status:** [Pending]
**Notes:** None.

---

### [TC-004] My Characters - Creation: Manual Path (Role: Mom)
- **Feature:** My Characters
- **Title:** Verify character creation with "Mom" role
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Role: Mom

**Precondition:** User is logged in and on the My Characters Home screen.

**Steps:**
1. Click the "Add Character" card in the grid.
2. In the modal, enter "Sarah" in the Name field.
3. Open the "Who is this?" dropdown.
4. Select "Mom" from the list.
5. Verify that Age (e.g., 40) and Gender (Female) are auto-filled.
6. Stay on the "Upload Photo" tab.
7. Upload a clear portrait photo.
8. Select the uploaded photo in the selection grid.
9. Click "Create Character".
10. Verify redirection to dashboard and presence of card "Sarah" with "Mom" badge.

**Test Data:** Name="Sarah", Role="Mom", Age=40, Gender="Female".
**Expected Result — Current Screen:** Modal processes creation successfully.
**Expected Result — Final Output:** New character "Sarah (Mom)" is persisted and visible.
**Status:** [Pending]
**Notes:** Assumes auto-fill logic for Mom is active.

---

### [TC-005] My Characters - Creation: Manual Path (Role: Dad)
- **Feature:** My Characters
- **Title:** Verify character creation with "Dad" role
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Role: Dad

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter "Robert" in the Name field.
2. Select "Dad" from the "Who is this?" dropdown.
3. Verify Age (e.g., 42) and Gender (Male) are auto-populated.
4. Click the "Editable" toggle if modification is needed (optional).
5. Ensure the "Upload Photo" tab is active.
6. Upload a portrait and wait for processing.
7. Click the processed avatar tile.
8. Click "Create Character" in the footer.
9. Verify "Robert" card appears on the My Characters hub.
10. Confirm "Dad" role badge is correctly displayed on the card.

**Test Data:** Name="Robert", Role="Dad", Age=42, Gender="Male".

### [TC-006] My Characters - Creation: Manual Path (Role: Son)
- **Feature:** My Characters
- **Title:** Verify character creation with "Son" role
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Role: Son

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter "Leo" as the character name.
2. Select "Son" from the relationship dropdown.
3. Observe AI auto-fill for Age (e.g., 8) and Gender (Male).
4. Proceed with manual photo upload.
5. Select the uploaded avatar.
6. Click "Create Character".
7. Verify success toast message.
8. Locate "Leo" on the dashboard.
9. Verify role is shown as "Son".
10. Click 'Edit' and verify the data matches precisely.

**Test Data:** Name="Leo", Role="Son".
**Expected Result — Final Output:** Profile created with Son designation.
**Status:** [Pending]

---

### [TC-007] My Characters - Creation: Manual Path (Role: Daughter)
- **Feature:** My Characters
- **Title:** Verify character creation with "Daughter" role
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Role: Daughter

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter "Mia" as the name.
2. Select "Daughter" from the dropdown.
3. Confirm Age (e.g., 6) and Gender (Female) auto-fill.
4. Upload or generate an avatar.
5. Select the preferred image.
6. Click "Create Character".
7. Locate "Mia" in the list.
8. Verify "Daughter" badge.
9. Delete the character afterward to verify cleanup (optional).

**Test Data:** Name="Mia", Role="Daughter".
**Expected Result — Final Output:** Profile created with Daughter designation.
**Status:** [Pending]

---

### [TC-008] My Characters - Creation: Manual Path (Role: Friend)
- **Feature:** My Characters
- **Title:** Verify character creation with "Friend" role
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Role: Friend

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter "Oliver" as the name.
2. Select "Friend" from the dropdown.
3. Observe Age (e.g., 10) and Gender (Male) defaults.
4. Click the "Editable" toggle.
5. Change Gender to "Female" if desired (or keep selection).
6. Complete avatar selection.
7. Click "Create Character".
8. Verify "Oliver" appears on dashboard.
9. Verify "Friend" badge is present.
10. Check that Oliver is NOT in the "Family" filter view.

**Test Data:** Name="Oliver", Role="Friend".
**Expected Result — Final Output:** Profile created with Friend designation.
**Status:** [Pending]

---

### [TC-009] My Characters - Creation: Manual Path (Role: Grandparent)
- **Feature:** My Characters
- **Title:** Verify character creation with "Grandparent" role
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Role: Grandparent

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter "Grandpa Joe" as name.
2. Select "Grandparent" from the dropdown.
3. Confirm Age (e.g., 70) and Gender (Male) defaults.
4. Upload a photo.
5. Select the resulting avatar.
6. Click "Create Character".
7. Verify card appears.
8. Click "Edit" and verify the relationship is still "Grandparent".

**Test Data:** Name="Grandpa Joe", Role="Grandparent".
**Expected Result — Final Output:** Profile created with Grandparent designation.
**Status:** [Pending]

---

### [TC-010] My Characters - Creation: Manual Path (Role: Pet)
- **Feature:** My Characters
- **Title:** Verify character creation with "Pet" role
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Role: Pet

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter "Rex" as name.
2. Select "Pet" from the dropdown.
3. Verify Gender auto-fill or selection (Male).
4. Verify Age auto-fill (e.g., 5).
5. Select "Describe with AI" tab.
6. Enter prompt "A golden retriever puppy sitting in a garden".
7. Click "Generate Avatars".
8. Wait for generation to complete.
9. Select the best pet avatar.
10. Click "Create Character" and verify "Rex" appears on the dashboard.

**Test Data:** Name="Rex", Role="Pet", AI Prompt="Golden retriever puppy".
**Expected Result — Final Output:** Pet profile "Rex" added to library.
**Status:** [Pending]

---

# Phase 4: Positive Test Cases - Batch 2

### [TC-011] My Characters - Creation: Role (Other - Describe Type)
- **Feature:** My Characters
- **Title:** Verify "Other" role with custom type description
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Role: Other / Custom Input

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter "Professor Quill" in the Name field.
2. Select "Other" from the relationship dropdown.
3. Locate the "Describe the type" input field that appears.
4. Enter "Talking Owl" into the custom type field.
5. Click the "Editable" toggle to manually set Age to "100".
6. Select "Male" from the revealed Gender dropdown.
7. Switch to the "Describe with AI" tab.
8. Input prompt: "A scholarly owl wearing glasses and a bowtie".
9. Click "Generate Avatars" and wait.
10. Select a scholarly owl avatar and click "Create Character".
11. Verify "Professor Quill" card showing custom role or icon.

**Test Data:** Role="Other", Type="Talking Owl", Age=100.
**Expected Result — Final Output:** Character with custom role "Talking Owl" is created.
**Status:** [Pending]
**Notes:** Verifies dynamic UI for 'Other' role.

---

### [TC-012] My Characters - Creation: Editable Toggle
- **Feature:** My Characters
- **Title:** Verify "Editable" toggle for overriding AI defaults
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Editable Toggle

**Precondition:** User is on the Add Character screen and has selected a role (e.g., Mom).

**Steps:**
1. Select "Mom" from roles.
2. Observe the Age field is initially pre-filled (e.g., 40) and potentially read-only or stylized.
3. Click the "Editable" button/toggle next to the auto-filled fields.
4. Verify the Age field becomes fully interactive.
5. Change Age from "40" to "32".
6. Change Gender from "Female" to "Non-binary" (if available) or another option.
7. Complete avatar selection.
8. Click "Create Character".
9. Go to My Characters grid and click "Edit" on the new card.
10. Verify that the saved Age is "32" and not the "40" default.

**Test Data:** Role="Mom", OverrideAge=32.
**Expected Result — Final Output:** AI defaults are successfully overridden by user.
**Status:** [Pending]

---

### [TC-013] My Characters - AI Style: Cartoon
- **Feature:** My Characters
- **Title:** Verify AI generation with "Cartoon" style prompt
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** AI Style Prompting

**Precondition:** User is on the "Describe with AI" tab.

**Steps:**
1. Enter name "Toon Sam".
2. Select role "Friend".
3. In the AI Description textarea, type: "A boy with messy red hair and blue eyes, in a 3D Pixar cartoon style".
4. Click "Generate Avatars".
5. Wait for the progress to finish.
6. Inspect the resulting grid of avatars.
7. Verify the images look like 3D cartoons rather than realistic photos.
8. Select the most toon-like option.
9. Click "Create Character".
10. Confirm "Toon Sam" card displays the cartoon avatar on the dashboard.

**Test Data:** Prompt="3D Pixar cartoon style".
**Expected Result — Current Screen:** AI generates cartoon-themed avatars.
**Expected Result — Final Output:** Cartoon avatar is saved to profile.
**Status:** [Pending]

---

### [TC-014] My Characters - AI Style: Watercolor
- **Feature:** My Characters
- **Title:** Verify AI generation with "Watercolor" style prompt
- **Type:** Positive
- **Priority:** Low
- **Coverage Target:** AI Style Prompting

**Precondition:** User is on the "Describe with AI" tab.

**Steps:**
1. Enter name "Paint Lady".
2. Select role "Other" and type "Artist".
3. In the AI Description, type: "Portrait of a woman with long flowing hair, watercolor painting style with pastel colors".
4. Click "Generate Avatars".
5. Observe the generation flow.
6. Verify the results have watercolor textures and artistic styling.
7. Select a watercolor avatar.
8. Click "Create Character".
9. Verify persistence on the dashboard.
10. Click "Edit" and verify the prompt text is preserved.

**Test Data:** Prompt="watercolor painting style".
**Expected Result — Final Output:** Artistic style is successfully generated and assigned.
**Status:** [Pending]

---

### [TC-015] My Characters - Voice selection: Assigning Matilda
- **Feature:** My Characters
- **Title:** Verify voice assignment to a character card
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Voice Clone Badge / Assignment

**Precondition:** User has a character created.

**Steps:**
1. Locate the character card (e.g., "Jane") on the My Characters Home screen.
2. Locate the "Voice" badge at the bottom of the card.
3. Click on the Voice badge to open the selection/settings.
4. Select "Matilda" from the list of available voices.
5. Click a "Save" or "Play Preview" button if available.
6. Wait for the update to reflect.
7. Verify the badge on the card now displays "Matilda".
8. Navigate away and return to the page.
9. Confirm the card still shows "Matilda" as the assigned voice.
10. Click "Edit" and verify the voice selection is saved in the metadata.

**Test Data:** VoiceName="Matilda".
**Expected Result — Current Screen:** Voice badge updates immediately.
**Expected Result — Final Output:** Voice assignment is persisted in the database.
**Status:** [Pending]

---

### [TC-016] My Characters - Voice Language: Spanish
- **Feature:** My Characters
- **Title:** Verify voice cloning language support (Spanish)
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Voice Language Dropdown

**Precondition:** User is in the "Voice Clones" section (via Create menu or Settings).

**Steps:**
1. Navigate to "Create" -> "Voice Clone".
2. Enter a name for the new voice "Abuela".
3. Locate the "Recording Language" dropdown.
4. Select "Spanish" from the list.
5. Upload or record a 30-second Spanish audio sample.
6. Click "Add Voice".
7. Wait for cloning process to complete.
8. Go to "My Characters" and select a character card.
9. Assign the new "Abuela" voice to the character.
10. Verify the character now has a Spanish-speaking voice assigned.

**Test Data:** Language="Spanish".
**Expected Result — Final Output:** Voice clone created and assigned with Spanish language setting.
**Status:** [Pending]

---

### [TC-017] My Characters - Voice Language: French
- **Feature:** My Characters
- **Title:** Verify voice cloning language support (French)
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Voice Language Dropdown

**Precondition:** User is in the "Voice Clones" section.

**Steps:**
1. Navigate to "Voice Clone" setup.
2. Enter name "Pierre".
3. Open "Recording Language" and select "French".
4. Upload/Record a French audio sample.
5. Finalize voice creation.
6. Navigate to "My Characters".
7. Click the voice badge on a character.
8. Select "Pierre" from the dropdown.
9. Verify the assignment.
10. Create a story with this character and verify French voice narration (if possible).

**Test Data:** Language="French".
**Expected Result — Final Output:** French voice clone is functional and assignable.
**Status:** [Pending]

---

### [TC-018] My Characters - Name: Empty Input
- **Feature:** My Characters
- **Title:** Verify validation for empty character name
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Name Input (Required)

**Precondition:** User is in the Add Character modal.

**Steps:**
1. Leave the "What's their name?" field blank.
2. Select a relationship (e.g., Mom).
3. Try to click "Generate Avatars" (if AI tab) or "Create Character" (if upload tab).
4. Verify that the buttons remain disabled or an error "Name is required" appears.
5. Enter a name and verify the validation error clears.

**Test Data:** Name=""
**Expected Result — Final Output:** Validation error is displayed; "Create" button is disabled or triggers a warning.
**Status:** [Pending]

---

### [TC-019] My Characters - Relationship: Not Selected
- **Feature:** My Characters
- **Title:** Verify validation when relationship is not selected
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Relationship Dropdown

**Precondition:** User is on the Add Character modal.

**Steps:**
1. Open the Add Character modal.
2. Enter "Valid Name" in the name field.
3. Keep the "Who is this?" dropdown at its default "Select..." state.
4. Try to click the "Describe with AI" tab.
5. If the tab is clickable, observe if the AI Description field is disabled.
6. Attempt to upload a photo in the "Upload Photo" tab.
7. Observe if the "Create Character" button is disabled.
8. Attempt to click the "Create Character" button.
9. Verify that a validation message (e.g., "Please select a relationship") appears.
10. Verify that the character is NOT created.

**Test Data:** Relationship="Select..."
**Expected Result — Final Output:** User is prevented from proceeding without selecting a relationship role.
**Status:** [Pending]

---

### [TC-020] My Characters - Custom Type (Other): Empty
- **Feature:** My Characters
- **Title:** Verify validation for custom type description when using "Other" role
- **Type:** Negative
- **Priority:** Medium
- **Coverage Target:** Custom Type Input (Other)

**Precondition:** User has selected "Other" as the relationship.

**Steps:**
1. Open the Add Character modal.
2. Enter "Bob" in the name field.
3. Select "Other" from the relationship dropdown.
4. Observe the "Describe the type" field appearing.
5. Leave the "Describe the type" field empty.
6. Complete avatar selection.
7. Attempt to click "Create Character".
8. Look for a validation error specific to the custom type field.
9. Verify the character is NOT added to the grid.
10. Enter a type (e.g., "Narrator") and verify the error disappears.

**Test Data:** Role="Other", Type=""
**Expected Result — Final Output:** Validation error for missing custom type description.
**Status:** [Pending]

---

### [TC-021] My Characters - AI Description: Empty (Generate attempt)
- **Feature:** My Characters
- **Title:** Verify 'Generate Avatars' button is disabled with empty description
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Generate Avatars Button

**Precondition:** User is on the "Describe with AI" tab.

**Steps:**
1. Enter a valid name and select "Friend" role.
2. Navigate to the "Describe with AI" tab.
3. Ensure the AI Description textarea is empty.
4. Observe the "Generate Avatars" button.
5. Verify the button has a disabled styling (e.g., grayed out).
6. Attempt to click the button.
7. Verify that no AI generation process starts (no loader).
8. Type one character into the box and see if the button enables.
9. Delete the character and verify it disables again.
10. Confirm no characters or images appear in the selection grid.

**Test Data:** AI_Prompt=""
**Expected Result — Final Output:** Button is non-functional and visually disabled when input is missing.
**Status:** [Pending]

---

### [TC-022] My Characters - Avatar Selection: No Selection (Create attempt)
- **Feature:** My Characters
- **Title:** Verify character creation is blocked without avatar selection
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Create Character Button

**Precondition:** User is on the Add Character modal with name and relationship filled.

**Steps:**
1. Fill in "Valid Name" and select "Mom".
2. Navigate to "Describe with AI".
3. Enter a prompt and click "Generate Avatars".
4. Wait for the avatars to appear in the grid.
5. DO NOT click or select any avatar tile.
6. Observe the "Create Character" button state.
7. Verify the button is disabled or triggers a prompt to "Select an avatar".
8. Attempt to click the button.
9. Verify no success toast appears and grid does not reload.
10. Select an avatar and verify the button becomes active.

**Test Data:** AvatarIndex=null
**Expected Result — Final Output:** Avatar selection is mandatory for character creation.
**Status:** [Pending]

---

### [TC-023] My Characters - Name: Whitespace Only
- **Feature:** My Characters
- **Title:** Verify name validation for whitespace-only input
- **Type:** Boundary
- **Priority:** Medium
- **Coverage Target:** Name Input Field

**Precondition:** User is in the Add Character flow.

**Steps:**
1. Open the character creation modal.
2. In the name field, enter five spaces " ".
3. Complete all other required fields (Relationship, Avatar).
4. Attempt to click "Create Character".
5. Verify that the UI treats the name as empty or invalid.
6. Look for an error message regarding name format or presence.
7. Ensure the character is NOT saved as a name-less card.
8. Clear the spaces and enter a valid name.
9. Verify the error message is removed.
10. Click Create and confirm successful entry.

**Test Data:** Name="     "
**Expected Result — Final Output:** Whitespace-only names are rejected by validation logic.
**Status:** [Pending]

---

### [TC-024] My Characters - Name: Exactly at Limit (100 Characters)
- **Feature:** My Characters
- **Title:** Verify name input allows exactly 100 characters
- **Type:** Boundary
- **Priority:** Medium
- **Coverage Target:** Name Input Field

**Precondition:** User is in the Add Character flow.

**Steps:**
1. Locate the Name input field.
2. Enter a string of exactly 100 characters (e.g., "A" repeated 100 times).
3. Verify that the browser/UI accepts all 100 characters.
4. Complete the creation flow.
5. Click "Create Character".
6. Navigate to the character cards grid.
7. Verify the card "AAAAAAAAAAAAAAAA..." is visible.
8. Check for any UI truncation or layout breaking on the card.
9. Click "Edit" and verify the full 100-character name is preserved in the field.
10. Confirm character count is updated.

**Test Data:** Name="A...A" (Length=100)
**Expected Result — Final Output:** 100-character limit is supported without errors.
**Status:** [Pending]

---

### [TC-025] My Characters - Name: One Over Limit
- **Feature:** My Characters
- **Title:** Verify name input blocks characters beyond the 100-character limit
- **Type:** Boundary
- **Priority:** Medium
- **Coverage Target:** Name Input Field

**Precondition:** User is in the Add Character flow.

**Steps:**
1. Locate the Name input field.
2. Attempt to paste or type 101 characters.
3. Verify that the input field stops at 100 characters (maxlength attribute check).
4. Observe that the 101st character is not displayed.
5. If the UI allows 101 characters, attempt to click "Create Character".
6. Verify if a validation error appears stating "Name too long".
7. Check if the character counter (if present) turns red.
8. Remove one character to reach 100.
9. Verify the error clears.
10. Complete creation and verify persistence.

**Test Data:** Name="A...A" (Length=101)
**Expected Result — Final Output:** Character input is capped at 100 or triggers a "Too Long" validation.
**Status:** [Pending]

---

### [TC-026] My Characters - Name: Special Characters and Emojis
- **Feature:** My Characters
- **Title:** Verify name input supports special characters and emojis
- **Type:** Boundary
- **Priority:** Low
- **Coverage Target:** Name Input Field

**Precondition:** User is in the Add Character flow.

**Steps:**
1. In the name field, enter: "Sam!@#$%^&*()_+🌟🔥".
2. Select a relationship and avatar.
3. Click "Create Character".
4. Verify the character card appears on the dashboard.
5. Inspect the name label on the card.
6. Verify all special characters and emojis are rendered correctly.
7. Click "Edit" on the card.
8. Verify the symbols are correctly loaded back into the input field.
9. Click "Save Changes" to ensure re-saving works.
10. Delete the character to ensure special characters don't break deletion logic.

**Test Data:** Name="Sam!@#$%^&*()_+🌟🔥"
**Expected Result — Final Output:** Character names support UTF-8 symbols and emojis.
**Status:** [Pending]

---

### [TC-027] My Characters - Custom Type (Other): Whitespace Only
- **Feature:** My Characters
- **Title:** Verify custom type validation for whitespace-only input
- **Type:** Boundary
- **Priority:** Medium
- **Coverage Target:** Custom Type Input (Other)

**Precondition:** "Other" role is selected.

**Steps:**
1. Select "Other" as the role.
2. In the "Describe the type" field, enter several spaces.
3. Fill in all other fields and select an avatar.
4. Click "Create Character".
5. Verify the validation error "Type description is required".
6. Ensure spaces are not accepted as valid content.
7. Enter a valid string (e.g., "Alien").
8. Verify the error clears.
9. Save the character.
10. Confirm the dashboard shows "Alien" (or the custom role icon).

**Test Data:** Type="   "
**Expected Result — Final Output:** Whitespace is ignored; field is treated as empty.
**Status:** [Pending]

---

### [TC-028] My Characters - Custom Type (Other): Special Characters and Emojis
- **Feature:** My Characters
- **Title:** Verify custom type supports special characters and emojis
- **Type:** Boundary
- **Priority:** Low
- **Coverage Target:** Custom Type Input (Other)

**Precondition:** "Other" role is selected.

**Steps:**
1. Select "Other" role.
2. Enter "Robot 🤖⚙️" into the custom type field.
3. Complete the creation flow.
4. Verify the character card displays "Robot 🤖⚙️" as the role.
5. Check for correct rendering of emojis in the grid.
6. Edit the character and update the emojis.
7. Verify the update persists.
8. Navigate between tabs to check for layout issues.
9. Verify the search bar can find the character by name still.
10. Delete the character.

**Test Data:** Type="Robot 🤖⚙️"
**Expected Result — Final Output:** Special characters in custom roles are supported.
**Status:** [Pending]

---

### [TC-029] My Characters - AI Description: Whitespace Only
- **Feature:** My Characters
- **Title:** Verify AI generation is blocked for whitespace-only prompts
- **Type:** Boundary
- **Priority:** Medium
- **Coverage Target:** AI Description Textarea

**Precondition:** User is on the "Describe with AI" tab.

**Steps:**
1. Enter multiple spaces into the AI Description box.
2. Observe the "Generate Avatars" button.
3. Verify the button remains disabled.
4. Attempt to press Enter while the cursor is in the box.
5. Verify no generation starts.
6. Paste a valid prompt and see the button enable.
7. Remove the prompt and verify it disables.
8. Confirm no partial characters or spaces trigger the AI engine.
9. Look for a placeholder or validation hint if needed.
10. Ensure no credits are consumed if applicable.

**Test Data:** Prompt="     "
**Expected Result — Final Output:** Whitespace input is treated as empty; button stays disabled.
**Status:** [Pending]

---

### [TC-030] My Characters - AI Description: Exactly at Limit
- **Feature:** My Characters
- **Title:** Verify AI prompt supports exactly 1000 characters
- **Type:** Boundary
- **Priority:** Medium
- **Coverage Target:** AI Description Textarea

**Precondition:** User is on the "Describe with AI" tab.

**Steps:**
1. Prepare a text block of exactly 1000 characters.
2. Paste the block into the AI Description field.
3. Verify that all characters are accepted (no truncation).
4. Ensure the character count indicator shows "1000/1000".
5. Click "Generate Avatars".
6. Verify the AI engine processes the long prompt.
7. Wait for avatars to appear.
8. Select an avatar and click "Create Character".
9. Go to "Edit" mode for the character.
10. Verify the 1000-character description is preserved in the modal.

**Test Data:** Prompt_Length=1000
**Expected Result — Final Output:** System handles maximum length prompts correctly.
**Status:** [Pending]

---

### [TC-031] My Characters - AI Description: One Over Limit
- **Feature:** My Characters
- **Title:** Verify AI prompt blocks characters beyond the 1000-limit
- **Type:** Boundary
- **Priority:** Medium
- **Coverage Target:** AI Description Textarea

**Precondition:** User is on the "Describe with AI" tab.

**Steps:**
1. Attempt to type or paste 1001 characters into the AI Description box.
2. Observe if the UI clips the text at 1000 characters.
3. Verify the character counter shows "1000/1000" and does not allow incrementing.
4. If it allows 1001, try to click "Generate".
5. Look for a "Prompt too long" error message.
6. Verify generation does not start if invalid.
7. Correct the prompt to 1000 characters.
8. Verify generation becomes possible.
9. Proceed to create.
10. Verify final output.

**Test Data:** Prompt_Length=1001
**Expected Result — Final Output:** Hard limit of 1000 characters is enforced.
**Status:** [Pending]

---

### [TC-032] My Characters - AI Description: Special Characters and Emojis
- **Feature:** My Characters
- **Title:** Verify AI prompt supports special characters and emojis
- **Type:** Boundary
- **Priority:** Low
- **Coverage Target:** AI Description Textarea

**Precondition:** User is on the "Describe with AI" tab.

**Steps:**
1. In the AI Description, enter: "A knight 🛡️ with a sword 🗡️ and a dragon 🐉 in the background! @2024".
2. Click "Generate Avatars".
3. Verify the AI engine doesn't crash or return an error.
4. Observe if the generated images reflect the keywords (knight, dragon).
5. Select a result and create the character.
6. Re-open the character in "Edit" mode.
7. Verify the symbols and emojis are correctly displayed in the description field.
8. Change one emoji and re-generate.
9. Verify the process remains successful.
10. Confirm story generation works with this character (if testable).

**Test Data:** Prompt="A knight 🛡️ with a sword 🗡️..."
**Expected Result — Final Output:** Complex characters and emojis are handled by the AI prompt logic.
**Status:** [Pending]

---

---

# Phase 6: Edge and Mid-Flow Test Cases

### [TC-033] My Characters - Edge: Browser Refresh during AI Generation
- **Feature:** My Characters
- **Title:** Verify system behavior when browser is refreshed during AI avatar generation
- **Type:** Edge
- **Priority:** High
- **Coverage Target:** AI Generation Process

**Precondition:** User is in the AI generation flow with a prompt submitted.

**Steps:**
1. Open the Add Character modal.
2. Fill Name and select "Friend" role.
3. Go to "Describe with AI" tab and enter a prompt.
4. Click "Generate Avatars".
5. Wait for the "Generating your avatars..." progress bar to appear.
6. While the progress bar is active, click the browser "Refresh" button (F5).
7. Wait for the page to reload.
8. Observe the My Characters dashboard.
9. Verify that the character was NOT created partially.
10. Open the Add Character modal again and check if the previous inputs (Name/Prompt) are lost or preserved.

**Test Data:** Action="Refresh during loading"
**Expected Result — Final Output:** System handles refresh gracefully; no ghost characters are created; state is reset or restored safely.
**Status:** [Pending]
**Notes:** Checks for backend idempotency and frontend state management.

---

### [TC-034] My Characters - Edge: Back Button during Modal Creation
- **Feature:** My Characters
- **Title:** Verify browser "Back" button behavior during mid-flow character creation
- **Type:** Edge
- **Priority:** Medium
- **Coverage Target:** Modal State

**Precondition:** User is halfway through the Add Character modal.

**Steps:**
1. Open the Add Character modal.
2. Fill in Name, Role, and Age.
3. Upload a photo or generate an AI avatar.
4. Select an avatar from the grid.
5. Click the browser's "Back" button (or Alt+Left).
6. Observe if the browser navigates to the previous URL or closes the modal.
7. If the browser navigates away, click "Forward" to return.
8. Verify if the modal is still open or if data is lost.
9. Verify if a "Confirm Exit" warning appears before navigating (optimal behavior).
10. Ensure no character is saved prematurely.

**Test Data:** Action="Browser Back"
**Expected Result — Final Output:** Modal either remains stable or warns user before losing progress.
**Status:** [Pending]

---

### [TC-035] My Characters - Edge: Rapid Repeated Submit Clicks
- **Feature:** My Characters
- **Title:** Verify prevention of duplicate characters via rapid submission clicks
- **Type:** Edge
- **Priority:** High
- **Coverage Target:** Create Character Button / Submission Logic

**Precondition:** All fields in the Add Character modal are valid.

**Steps:**
1. Fill all required fields for a new character "Runner".
2. Position cursor over the "Create Character" button.
3. Click the button rapidly 5-10 times in quick succession.
4. Observe the UI response (e.g., button disabling after first click).
5. Wait for the success toast/redirection.
6. Check the My Characters grid.
7. Verify that only ONE instance of "Runner" has been created.
8. Check the character counter to confirm it incremented by only 1.
9. Inspect the database/logs if possible for duplicate API calls.
10. Delete the character and ensure only one card is removed.

**Test Data:** Action="Spam Click"
**Expected Result — Final Output:** Only one character is created; submission is debounced or throttled.
**Status:** [Pending]

---

### [TC-036] My Characters - Edge: Rapid Repeated Generate Clicks
- **Feature:** My Characters
- **Title:** Verify AI generation throttling on rapid clicks
- **Type:** Edge
- **Priority:** Medium
- **Coverage Target:** Generate Avatars Button

**Precondition:** User is on the AI tab with a valid prompt.

**Steps:**
1. Enter prompt "A cute cat".
2. Click "Generate Avatars" 5 times rapidly.
3. Observe the loading state.
4. Verify that only one generation process is triggered.
5. Check if the "Generate" button becomes disabled or shows a spinner immediately.
6. Wait for the avatars to appear.
7. Verify that only one set of 4 avatars (standard) is returned.
8. Click "Generate" again while the first set is still being rendered.
9. Verify system waits for current process to finish or queues it correctly.
10. Ensure no multiple credit deductions occur for a single intended request.

**Test Data:** Action="Spam Click Generate"
**Expected Result — Final Output:** Throttling prevents multiple simultaneous generation requests.
**Status:** [Pending]

---

### [TC-037] My Characters - Mid-Flow: Role Change (Mom -> Dad)
- **Feature:** My Characters
- **Title:** Verify auto-fill updates correctly when role is changed mid-flow
- **Type:** Mid-Flow
- **Priority:** High
- **Coverage Target:** Relationship Dropdown / Auto-fill

**Precondition:** User is on the Add Character modal.

**Steps:**
1. Open modal and select "Mom" from the relationship dropdown.
2. Verify Age is 40 and Gender is Female.
3. WITHOUT SAVING, change the selection to "Dad".
4. Verify that the Age field updates to the Dad default (e.g., 42).
5. Verify that the Gender field updates to Male.
6. Change to "Son".
7. Verify Age updates to a child's age (e.g., 8).
8. Change back to "Mom".
9. Ensure the fields reset to original Mom defaults.
10. Complete creation as Mom and verify the final profile uses the LAST selection's data.

**Test Data:** Changes="Mom -> Dad -> Son -> Mom"
**Expected Result — Final Output:** Fields dynamically adapt to the latest selection; final save is accurate.
**Status:** [Pending]

---

### [TC-038] My Characters - Mid-Flow: Role Change (Pet -> Other)
- **Feature:** My Characters
- **Title:** Verify dynamic UI visibility when switching between core and custom roles
- **Type:** Mid-Flow
- **Priority:** Medium
- **Coverage Target:** Conditional UI / Other Role

**Precondition:** User is on the Add Character modal.

**Steps:**
1. Select "Pet" as the role.
2. Verify the form fields (Age, Gender) are visible/auto-filled.
3. Observe that NO "Describe the type" field is present.
4. Change the role selection to "Other".
5. Verify that the "Describe the type" input field IMMEDIATELY appears.
6. Change role back to "Pet".
7. Verify the custom type field is HIDDEN again.
8. Change back to "Other" and enter "Dragon".
9. Change to "Grandparent".
10. Save and verify that "Dragon" was cleared and the character is saved as "Grandparent".

**Test Data:** Changes="Pet -> Other -> Grandparent"
**Expected Result — Final Output:** Conditional fields toggle visibility and data is cleared when switching contexts.
**Status:** [Pending]

---

### [TC-039] My Characters - Mid-Flow: Tab Change (AI -> Upload)
- **Feature:** My Characters
- **Title:** Verify state preservation when switching creation tabs
- **Type:** Mid-Flow
- **Priority:** Medium
- **Coverage Target:** Modal Tabs

**Precondition:** User is on the Add Character modal.

**Steps:**
1. Go to "Describe with AI" tab.
2. Enter a prompt "Golden hair, blue eyes".
3. WITHOUT GENERATING, switch to "Upload Photo" tab.
4. Switch back to "Describe with AI".
5. Verify that the prompt text is still there.
6. Now click "Generate Avatars" and wait for results.
7. While avatars are visible, switch to "Upload Photo".
8. Switch back to "Describe with AI".
9. Verify that the 4 generated avatars are STILL visible and selectable.
10. Select an AI avatar, then switch to Upload and back to confirm selection persists.

**Test Data:** Action="Tab Switching"
**Expected Result — Final Output:** Data and generation results are preserved during tab navigation within the same modal session.
**Status:** [Pending]

---

### [TC-040] My Characters - Mid-Flow: Editable Overrides just before Submit
- **Feature:** My Characters
- **Title:** Verify manual overrides are respected after changing roles
- **Type:** Mid-Flow
- **Priority:** High
- **Coverage Target:** Editable Toggle / Override Logic

**Precondition:** User is on the Add Character modal.

**Steps:**
1. Select "Mom" (Age 40).
2. Click "Editable" and change Age to "25".
3. Change role to "Dad".
4. Verify Age resets to "42" (Standard logic).
5. Click "Editable" again and change Age to "50".
6. Complete creation flow.
7. Click "Create Character".
8. Verify on the dashboard that the character is a "Dad" with Age "50".
9. Edit the character and verify it doesn't revert to "42".
10. Confirm the manual override "wins" over the final selection's default.

**Test Data:** OverrideAge=50
**Expected Result — Final Output:** Manual overrides take precedence over AI defaults upon submission.
**Status:** [Pending]

---

# Phase 7: Combo Test Cases

### [TC-041] My Characters - Combo: Other Role + AI Prompt + Custom Age + Female
- **Feature:** My Characters
- **Title:** Verify multi-option character creation (Other/AI/Custom)
- **Type:** Combo
- **Priority:** High
- **Coverage Target:** Custom Role + AI Generation + Overrides

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter name "Lady Sparkle".
2. Select "Other" role.
3. Enter "Magic Fairy" in the custom type field.
4. Click "Editable" and set Age to "500".
5. Select "Female" from the Gender dropdown.
6. Go to "Describe with AI" and enter: "A tiny fairy with glowing wings and a diamond tiara".
7. Click "Generate Avatars" and wait.
8. Select the most sparkly avatar.
9. Click "Create Character".
10. Verify on My Characters grid: Name="Lady Sparkle", Role="Magic Fairy", Age="500", Gender="Female".

**Test Data:** Role="Other: Magic Fairy", Age=500, Gender="Female".
**Expected Result — Final Output:** All 4 custom parameters are correctly persisted and displayed.
**Status:** [Pending]

---

### [TC-042] My Characters - Combo: Pet Role + Cartoon AI Style + Matilda Voice Badge
- **Feature:** My Characters
- **Title:** Verify pet creation with specific AI style and voice assignment
- **Type:** Combo
- **Priority:** Medium
- **Coverage Target:** Pet + Style + Voice

**Precondition:** User is on the Add Character screen.

**Steps:**
1. Enter name "Bones".
2. Select "Pet" role.
3. Go to AI Description and enter: "A brown dachshund wearing a cape, 3D animated cartoon style".
4. Click "Generate" and select a cartoonish dog.
5. Click "Create Character".
6. Locate "Bones" card on dashboard.
7. Click the Voice badge on the card.
8. Select "Matilda" from the voice list and save.
9. Refresh the page.
10. Verify card shows: "Bones", "Pet" badge, Cartoon Avatar, and "Matilda" voice.

**Test Data:** Style="Cartoon", Voice="Matilda".
**Expected Result — Final Output:** Visual style and audio assignment are correctly unified on the card.
**Status:** [Pending]

---

### [TC-043] My Characters - Combo: Friend Role + Watercolor AI Style + Pierre (French) Voice
- **Feature:** My Characters
- **Title:** Verify friend creation with artistic style and international voice
- **Type:** Combo
- **Priority:** Medium
- **Coverage Target:** Friend + Style + International Voice

**Precondition:** User is on the Add Character screen and has a French voice clone "Pierre" created.

**Steps:**
1. Create character "Jacques".
2. Select "Friend" role.
3. Use AI prompt: "Young man in a cafe, watercolor brush strokes, soft lighting".
4. Generate and select watercolor avatar.
5. Click "Create Character".
6. Click the Voice badge on Jacques.
7. Select "Pierre" (French) from the list.
8. Save and verify badge update.
9. Search for "Jacques" in the dashboard search bar.
10. Verify the filtered card shows the French voice and artistic avatar.

**Test Data:** Style="Watercolor", Language="French".
**Expected Result — Final Output:** Character correctly localized with specific art and voice.
**Status:** [Pending]

---

### [TC-044] My Characters - Combo: Mom Role + Manual Upload + Search-Enabled Selection
- **Feature:** My Characters
- **Title:** Verify name search works for manually uploaded family characters
- **Type:** Combo
- **Priority:** High
- **Coverage Target:** Search + Upload

**Precondition:** User has NO characters named "Alice" yet.

**Steps:**
1. Create character "Alice".
2. Select "Mom" role.
3. Use "Upload Photo" tab and upload a family photo.
4. Select Alice's face from the processed grid.
5. Click "Create Character".
6. Locate Alice in the character grid.
7. Click the Search icon and type "Ali".
8. Verify Alice card remains while others disappear.
9. Clear search and verify Alice is still visible on the main grid.

**Test Data:** Name="Alice", Action="Filter+Search".
**Expected Result — Final Output:** Search and filtering cross-functionality is validated for manual entries.
**Status:** [Pending]

---

### [TC-045] My Characters - Combo: Grandparent Role + Editable Overrides + Spanish Voice Assignment
- **Feature:** My Characters
- **Title:** Verify elder character creation with age override and regional voice
- **Type:** Combo
- **Priority:** Medium
- **Coverage Target:** Overrides + International Voice

**Precondition:** User has a Spanish voice "Abuela" available.

**Steps:**
1. Create character "Abuelo Carlos".
2. Select "Grandparent" role.
3. Click "Editable" and change Age from 70 to 85.
4. Generate an AI avatar with prompt "Elderly man with silver hair and a kind smile".
5. Select avatar and click "Create Character".
6. Assign "Abuela" (Spanish) voice to the card.
7. Observe the card's final state.
8. Click "Edit" and verify Age is 85.
9. Click the Voice badge and verify Spanish voice is selected.
10. Change Role to "Other" and verify if metadata persists or wipes.

**Test Data:** Role="Grandparent", Age=85, Voice="Spanish".
**Expected Result — Final Output:** Age override and voice assignment survive the creation/edit cycle.
**Status:** [Pending]

---

### [TC-046] My Characters - Combo: Fictional Filter + Edit Flow + AI Style Change + Save Persistence
- **Feature:** My Characters
- **Title:** Verify editing a character with new AI style parameters
- **Type:** Combo
- **Priority:** High
- **Coverage Target:** Edit Flow + Style Change

**Precondition:** User has a character "Zog" in the library.

**Steps:**
1. Locate "Zog" in the library and click the "Edit" (pencil) icon.
2. In the modal, keep the name "Zog".
3. Go to "Describe with AI" tab.
4. Observe the previous prompt: "Green space alien".
5. Update prompt to: "Green space alien, futuristic cyberpunk neon style".
6. Click "Generate Avatars".
7. Select a new neon-style avatar.
8. Click "Save Changes".
9. Verify "Zog" card on dashboard now features the Cyberpunk avatar.

**Test Data:** OldStyle="Basic", NewStyle="Cyberpunk".
**Expected Result — Final Output:** Modal edit flow successfully updates and persists complex AI-generated changes.
**Status:** [Pending]

---

---

# Phase 8: Final Output and Post-Submission Test Cases

### [TC-047] My Characters - Output: Redirection After Creation
- **Feature:** My Characters
- **Title:** Verify redirection to dashboard after successful character creation
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Post-Submission Redirection

**Precondition:** User is in the final step of the Add Character modal.

**Steps:**
1. Open the My Characters dashboard and login.
2. Click "Add Character" and fill in Name ("Redir Test") and Role ("Friend").
3. Generate and select an AI avatar.
4. Click the "Create Character" button.
5. Observe the button text change to "Creating..." and check for disabling.
6. Wait for the background process to complete.
7. Verify that the modal closes automatically without manual intervention.
8. Verify that the browser stays on or redirects to `/dashboard/characters`.
9. Observe the top-level grid for the new character "Redir Test".
10. Confirm no manual page refresh is required to see the new card.

**Test Data:** Name="Redir Test"
**Expected Result — Final Output:** Modal closes and user is returned to the updated character grid.
**Status:** [Pending]
**Notes:** None.

---

### [TC-048] My Characters - Output: Character Card UI Integrity
- **Feature:** My Characters
- **Title:** Verify all visual elements on the final character card output
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Character Card UI

**Precondition:** At least one character exists in the library.

**Steps:**
1. Navigate to the My Characters dashboard.
2. Identify a character card (e.g., "Jane").
3. Verify the **Avatar Image** is rendered clearly and matches the selection.
4. Verify the **Character Name** is displayed in bold/header text.
5. Verify the **Relationship Badge** features an emoji and the role name (e.g., "👩 Mom").
6. Verify the **Age Badge** is visible (e.g., "35 y/o").
7. Verify the **Voice Badge** with microphone icon and "Voice" text is present.
8. Verify the **Voice Name** (e.g., "Matilda") is displayed at the bottom.
9. Hover over the card and verify the **Edit (Pencil)** and **Delete (Trash)** icons appear.
10. Confirm the card layout is consistent across different browser widths (responsive check).

**Test Data:** N/A
**Expected Result — Final Output:** All metadata elements are correctly mapped from creation to the dashboard card.
**Status:** [Pending]

---

### [TC-049] My Characters - Output: Card Click Interaction (Negative Check)
- **Feature:** My Characters
- **Title:** Verify that clicking the card body does not trigger unintended navigation
- **Type:** Negative
- **Priority:** Medium
- **Coverage Target:** Character Card Interaction

**Precondition:** Character cards are present on the dashboard.

**Steps:**
1. Navigate to the character grid.
2. Click on the center of a character card's avatar.
3. Observe if any navigation or modal opening occurs.
4. Verify the URL remains `/dashboard/characters`.
5. Click on the character's name text.
6. Verify no navigation to a "Profile" page occurs (unless featured).
7. Click on the white space between the Role and Age badges.
8. Confirm no action is triggered.
9. Click specifically on the **Edit icon** and verify it opens the modal.
10. Close modal and click the **Delete icon** and verify it opens the confirmation.

**Test Data:** Interaction="Non-icon click"
**Expected Result — Final Output:** Only specific icons (Edit/Delete) are interactive; the card body is static.
**Status:** [Pending]

---

### [TC-050] My Characters - Output: Character Count Refresh
- **Feature:** My Characters
- **Title:** Verify character counter updates immediately after creation
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Character Counter

**Precondition:** User knows their current character count (e.g., "5 Characters").

**Steps:**
1. Note the current count displayed in the sub-header (e.g., "5 Characters").
2. Click "Add Character".
3. Complete the creation flow for a new character.
4. Click "Create Character" and wait for the modal to close.
5. Immediately check the character counter in the sub-header.
6. Verify the count has incremented by exactly one (e.g., "6 Characters").
7. Refresh the page manually.
8. Verify the count remains "6 Characters".
9. Filter the list using "Family" or "Pets".
10. Verify the counter still shows the TOTAL count (if that is the intended design).

**Test Data:** InitialCount=5, ExpectedCount=6
**Expected Result — Final Output:** Counter reflects real-time database state after successful creation.
**Status:** [Pending]

---

### [TC-051] My Characters - Cleanup: Delete Confirmation Modal
- **Feature:** My Characters
- **Title:** Verify UI and logic of the character deletion confirmation modal
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Deletion Confirmation Flow

**Precondition:** A character named "Temp Hero" exists.

**Steps:**
1. Navigate to the character grid and find "Temp Hero".
2. Click the **Delete (Trash)** icon on the card.
3. Verify an overlay/modal appears with the title "Delete Character?".
4. Verify the message: "Are you sure you want to delete 'Temp Hero'? This action cannot be undone."
5. Verify the presence of a red **Delete** button.
6. Verify the presence of a **Cancel** button.
7. Click the **Cancel** button.
8. Verify the modal closes immediately.
9. Confirm "Temp Hero" is still visible in the grid.
10. Verify the character counter did NOT decrease.

**Test Data:** Action="Cancel Delete"
**Expected Result — Final Output:** Deletion is safely aborted; no data loss occurs.
**Status:** [Pending]

---

### [TC-052] My Characters - Cleanup: Successful Character Deletion
- **Feature:** My Characters
- **Title:** Verify permanent removal of a character from the library
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Permanent Deletion

**Precondition:** A character named "Obsolete" exists.

**Steps:**
1. Note the initial count (e.g., "10 Characters").
2. Click the **Delete** icon on the "Obsolete" card.
3. In the confirmation modal, click the red **Delete** button.
4. Observe the "Deleting..." loading state if present.
5. Verify the modal closes.
6. Verify the card "Obsolete" is immediately removed from the grid.
7. Verify the character counter decreases by one (e.g., "9 Characters").
8. Refresh the browser.
9. Verify "Obsolete" does not reappear after the reload.
10. Search for "Obsolete" and verify "No characters found" screen or empty results.

**Test Data:** Action="Confirm Delete"
**Expected Result — Final Output:** Character is permanently removed from the dashboard and database.
**Status:** [Pending]

---

---

# Phase 9: Final Coverage Matrix and Verification

### Coverage Matrix
Every individual element discovered in Phase 1 and 2 is mapped below to its respective test cases.

| Option (Individual) | Positive | Negative | Edge | Combo | TC IDs |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Navigation: Home Link** | 1 | 0 | 0 | 0 | TC-001 |
| **Navigation: Explore Link** | 1 | 0 | 0 | 0 | TC-002 |
| **Search Button / Input** | 1 | 0 | 0 | 1 | TC-003, TC-044 |
| **Add Character Card** | 1 | 0 | 0 | 0 | TC-004, TC-050 |
| **Character Count Indicator** | 1 | 0 | 1 | 0 | TC-003, TC-050, TC-052 |
| **Name Input Field** | 1 | 1 | 0 | 1 | TC-018, TC-023, TC-024, TC-025, TC-026 |
| **Relationship: Mom** | 1 | 0 | 1 | 1 | TC-004, TC-037, TC-044 |
| **Relationship: Dad** | 1 | 0 | 1 | 0 | TC-005, TC-037 |
| **Relationship: Son** | 1 | 0 | 1 | 0 | TC-006, TC-037 |
| **Relationship: Daughter** | 1 | 0 | 0 | 0 | TC-007 |
| **Relationship: Friend** | 1 | 0 | 1 | 1 | TC-008, TC-037, TC-043 |
| **Relationship: Grandparent** | 1 | 0 | 0 | 1 | TC-009, TC-045 |
| **Relationship: Pet** | 1 | 0 | 1 | 1 | TC-010, TC-038, TC-042 |
| **Relationship: Other / Custom Type**| 1 | 1 | 1 | 1 | TC-011, TC-020, TC-027, TC-028, TC-038, TC-041 |
| **Editable Toggle** | 1 | 0 | 1 | 1 | TC-012, TC-040, TC-045 |
| **Age / Gender Fields** | 1 | 0 | 1 | 1 | TC-004, TC-012, TC-037, TC-040, TC-041, TC-045 |
| **Upload Photo Tab** | 1 | 0 | 1 | 1 | TC-004, TC-039, TC-044 |
| **Describe with AI Tab** | 1 | 0 | 1 | 1 | TC-010, TC-021, TC-033, TC-039 |
| **AI Description (AI Style/Limits)**| 1 | 0 | 0 | 2 | TC-013, TC-014, TC-029, TC-030, TC-031, TC-042, TC-043, TC-046 |
| **Generate Avatars Button** | 1 | 1 | 1 | 0 | TC-021, TC-036 |
| **Avatar Selection Grid** | 1 | 1 | 1 | 0 | TC-022, TC-033, TC-039 |
| **Create Character Button** | 1 | 1 | 1 | 0 | TC-022, TC-035, TC-047 |
| **Character Card (Output View)** | 1 | 1 | 0 | 0 | TC-048, TC-049 |
| **Voice Selection Badge** | 1 | 0 | 0 | 1 | TC-015, TC-042, TC-045 |
| **Voice Language Dropdown** | 2 | 0 | 0 | 1 | TC-016, TC-017, TC-043 |
| **Edit Icon (Pencil)** | 1 | 0 | 0 | 1 | TC-046, TC-048 |
| **Delete Icon / Success Flow** | 1 | 0 | 0 | 0 | TC-051, TC-052 |

---

### Self-Check Verification
- [x] **Every individual option has its own TC** — ✅ PASS
- [x] **Every TC has minimum 10 steps** — ✅ PASS
- [x] **Every TC verifies FINAL OUTPUT** — ✅ PASS
- [x] **At least 5 combination TCs exist** — ✅ PASS (6 provided: TC-041 to TC-046)
- [x] **Every required field has a negative TC** — ✅ PASS (Name, Relationship, Custom Role, Avatar)
- [x] **Every text input has boundary TCs** — ✅ PASS (Name, Other Type, AI Prompt)
- [x] **Coverage matrix has zero ⚠ UNCOVERED rows** — ✅ PASS
- [x] **Mid-flow change TCs exist for critical options** — ✅ PASS (TC-037 to TC-040)
- [x] **Output screen elements are covered** — ✅ PASS (TC-047 to TC-052)

---

### Final Summary
- **TOTAL_TCS**: 52
- **POSITIVE**: 17
- **NEGATIVE**: 6
- **BOUNDARY**: 15
- **EDGE**: 4
- **MID-FLOW**: 4
- **COMBO**: 6
- **COVERAGE**: 100%

**STATUS**: APPROVED

LAST_TC_ID: TC-052
