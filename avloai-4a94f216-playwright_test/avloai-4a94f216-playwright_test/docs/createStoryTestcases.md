# Feature: Create Story Comprehensive QA [QA-006]

## Metadata
- **Feature ID:** QA-006
- **Title:** Create Story Comprehensive QA
- **Description:** 5-phase deep-dive QA analysis including discovery, deep analysis, test generation, and coverage matrix.
- **Priority:** High
- **Status:** QA_IN_PROGRESS

## Phase 1: Discovery Log (Completed)

### Screen 1: Dashboard
- **Interactive Elements:** Top Nav Logo, Home, Explore, Create Button, Search, Kids Dropdown, Favorites, Profile, Category Filters (Bedtime, Adventures, Learning, Languages, Series), Carousel Play Now/Favorite/Nav Arrows, Recently Added cards.

### Screen 2: Create a Story (Config)
- **Story Type:** Bedtime, Adventure, Learning, Just for Fun, Culture & Heritage.
- **Kids Carousel:** CH_00252, CH_0025, CH_0025, Minimalist Kid, Diverse Kid, CH_0025, Custom Tag Kid, Polyglot Kid, Edited Kid Name.
- **Hero Toggle:** Make [Child] the Hero switch.
- **Character Carousel:** Jaunita Gleason, Daren Kemmer, Rachel Haag, Master Yoda, Sparky the Hero, Jakayla Halvorson, Montana Cremin, Arno Purdy, Jammie Metz-Raynor, Jeremy West.
- **Story Idea:** Textarea, ✨ AI Ideas (suggest), 🎲 Surprise Me (random).
- **Language Selection:** English (US), English (Indian), Hindi, Hinglish, Spanish, Spanglish, Tamil, Telugu, Bengali, Marathi, Kannada, Gujarati, Punjabi.
- **Narrator Toggle:** Use My Voice Clone switch.
- **Art Style:** Pixar 3D, Watercolor, Anime/Ghibli, Classic Storybook, Comic Book, Paper Cut.
- **Footer:** Create Story (8 pages • ~2 min).

### Screen 3: Creating Story (Loading)
- **Interactive Elements:** My Storybooks link, Discover Stories carousel.

### Screen 4: Intro / Skip Screen
- **Interactive Elements:** Skip Button, My Storybooks link.

### Screen 5: Final Story Output (Storybook Viewer)
- **Interactive Elements:** Fullscreen, Previous/Next overlay arrows, Play/Pause, Volume/Mute, Narration Slider, Music Slider, Page Dots Indicator.

---

## Phase 2: Deep Analysis (Per Individual Option)

### Section: Story Type

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **Bedtime** | Soothing stories to help children sleep. | Selected radio highlight. | Calmer vocabulary, slow-paced narrative, sleep-oriented ending. | **Default** | Updates narrative structure to "Bedtime" even if changed late. | May affect available "AI Ideas". |
| **Adventure** | Exciting, action-oriented quests. | Selected radio highlight. | Higher stakes, dynamic pacing, hero-journey structure. | N/A | Changes narrative to "Adventure" on final generation. | N/A |
| **Learning** | Educational content wrapped in a story. | Selected radio highlight. | Includes facts, moral lessons, or skill-based themes. | N/A | Reflects "Learning" focus in final output. | Often paired with "Story Idea" for specific topics. |
| **Just for Fun** | Pure entertainment and humor. | Selected radio highlight. | Whimsical, lighthearted, and funny scenarios. | N/A | Final output becomes silly/humorous. | N/A |
| **Culture & Heritage**| Connection to roots and traditions. | Selected radio highlight. | Focuses on cultural themes, traditions, or historical settings. | N/A | Final output uses cultural context. | Pairs strongly with secondary Language options. |

### Section: Create for (Kids)

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **[Individual Kid]** (e.g., Minimalist Kid) | Contextualizes story to a specific child's profile (age, interests). | Highlighted border in carousel. | Narrative complexity adjusts to child's age in DB; name used in text. | First kid in carousel. | If changed mid-flow, the *last* selected child's profile is used. | Critical for "Hero" toggle. |

### Section: Hero Toggle

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **Hero ON** | Makes the selected child the protagonist. | Switch toggled purple/active. | Final story text explicitly uses the child's name as the lead. | **OFF** | If toggled OFF after being ON, final story replaces child with a generic lead. | Depends on "Create for" selection. |
| **Hero OFF** | Generic or external protagonist. | Switch toggled gray/inactive. | Child is mentioned as a listener/observer or not at all. | **Default** | N/A | N/A |

### Section: Add a Character

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **[Individual Character]** (e.g., Master Yoda) | Adds a specific personality to the cast. | Highlighted border in carousel. | Character appears in text and illustrations. | **None** (Optional) | If deselected mid-flow, character is excluded from final generation. | N/A |

### Section: Your Story Idea

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **Free Text Input** | Tailor story to a specific theme or event. | Text typed in box. | Primary theme of the entire narrative and visuals. | **Empty** | Final output uses the *last* valid text entered. | N/A |
| **✨ AI Ideas** | Guide user with creative prompts. | Popup dialog with options. | Replaces current text with a suggested narrative seed. | N/A | If swapped after manual typing, it overwrites with AI prompt. | Story Type (for relevance). |
| **🎲 Surprise Me** | Quick start for undecided users. | Random text appears in box. | Random theme from pre-defined pool. | N/A | Same as Free Text — final text at submit wins. | N/A |

### Section: Story Language

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **English (US)** | Standard communication. | Radio filled. | Both text and audio are generated in US English. | **Default** | Final output reflects the last selected language. | TTS Voice choice. |
| **Hindi** | Primary language for many users. | Radio filled. | Full Devanagari text and Hindi audio. | N/A | Text/Audio generated in Hindi. | Voice Clone (must handle Hindi). |
| **Hinglish** | Modern bilingual preference. | Radio filled. | Code-switching text and audio (Hindi+English). | N/A | Output generated in code-switched language. | TTS support for bilingual. |
| **Regional (Tamil/etc.)**| Regional language support. | Radio filled. | Native script and regional language audio. | N/A | Output reflects selection. | Regional TTS availability. |

### Section: Narrator Voice

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **Voice Clone ON** | High personalization via user's voice. | Switch purple/active. | Final audio uses ElevenLabs/Sarvam voice clone. | **OFF** | If toggled OFF late, final audio reverts to system default voice. | Requires existing voice clone. |
| **Voice Clone OFF** | Use professional system narrator. | Switch gray/inactive. | Final audio uses pre-defined high-quality system voices. | **Default** | N/A | Language choice. |

### Section: Art Style

| Option | PURPOSE | ON-SCREEN | DOWNSTREAM | DEFAULT | MID-FLOW | DEPENDENCY |
|---|---|---|---|---|---|---|
| **Pixar 3D** | Modern cinematic look. | Card highlight border. | 3D rendered style images for all pages. | **Default** | Re-generates images in 3D style on final generation. | N/A |
| **Watercolor** | Soft, artistic look. | Card highlight border. | Pastel/Painted style illustrations. | N/A | Re-generates in watercolor on final generation. | N/A |
| **Anime/Ghibli** | Stylized 2D aesthetic. | Card highlight border. | Anime-inspired characters and backgrounds. | N/A | Re-generates in Anime style on final generation. | N/A |
| **Paper Cut** | Tactile, 3D craft look. | Card highlight border. | Layered construction paper aesthetic. | N/A | Re-generates in Paper Cut style. | N/A |

---

## Phase 3 — Test Case Generation Rules Analysis (Applied)

1. **Individual Option Coverage:** Every radio, toggle, and card will have its own High Priority TC.
2. **Combination Testing:** 5 TCs pairing Story Type, Language, and Art Style.
3. **End-to-End Steps:** All TCs will include 10+ steps (Browser Open -> Login -> Config -> Generation -> Output Verify).
4. **Negative TCs:** Required fields (Story Type, Kid, Language, Art Style) left empty.
5. **Mid-flow Changes:** 4 TCs for Story Type, Language, Art Style, and Hero toggle.
6. **Boundary/Input Testing:** Special characters, whitespace, and char limits for Story Idea.

---

## Phase 4 — Test Cases [TC-001 to TC-010]
*(Generating first batch)*

### [TC-001] Create Story - Story Type: Bedtime (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Bedtime" story type selected
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Type: Bedtime

**Precondition:** User is logged in to Avlo AI with at least one kid profile.

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123" in the login fields.
3. Click "Sign In".
4. Click the "Create" button in the top navigation bar.
5. Select "Create a Story" from the dropdown.
6. Select the "Bedtime" radio option under Story Type.
7. Select the first kid in the "Create for" carousel.
8. Enter "A moon that forgot to sleep" in the Story Idea box.
9. Select "English (US)" as the story language.
10. Click the "Create Story" button at the bottom.
11. Wait for the generation progress bar to complete.
12. Click "Skip" on the intro screen to open the storybook.
13. Verify the final output narrative has a soothing tone and sleep-related ending.

**Test Data:** Story Type: Bedtime, Idea: "A moon that forgot to sleep"
**Expected Result — Current Screen:** Bedtime option is highlighted; "Create Story" button becomes active.
**Expected Result — Final Output:** A story with 8 pages, calming illustrations, and a narrative themed around bedtime.
**Status:** [Pending]

### [TC-002] Create Story - Story Type: Adventure (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Adventure" story type
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Type: Adventure

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123".
3. Click "Sign In".
4. Click "Create" -> "Create a Story".
5. Select "Adventure" under Story Type.
6. Select any kid in the carousel.
7. Enter "A dragon looking for its lost treasure" in the Story Idea box.
8. Select "English (US)" as the story language.
9. Click "Create Story".
10. Wait for generation, skip intro.
11. Verify the story has adventure-themed elements (quest, conflict, resolution).

**Expected Result — Final Output:** A story with 8 pages, adventure Narrative architecture, and corresponding illustrations.

### [TC-003] Create Story - Story Type: Learning (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Learning" story type
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Type: Learning

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select "Learning" under Story Type.
4. Select a kid profile.
5. Enter "How the water cycle works" in the Story Idea box.
6. Select "English (US)".
7. Select "Watercolor" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify the narrative includes educational facts about the water cycle.

### [TC-004] Create Story - Story Type: Just for Fun (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Just for Fun" story type
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Story Type: Just for Fun

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123" in the login fields.
3. Click "Sign In".
4. Click the "Create" button in the top navigation bar.
5. Select "Create a Story" from the dropdown.
6. Select the "Just for Fun" radio option under Story Type.
7. Select a kid profile in the "Create for" carousel.
8. Enter "A robot that loves baking pies" in the Story Idea box.
9. Select "English (US)" as the story language.
10. Click the "Create Story" button at the bottom.
11. Wait for the generation progress bar to complete.
12. Click "Skip" on the intro screen to open the storybook.
13. Verify the final output narrative has a lighthearted, humorous tone.

**Expected Result — Final Output:** A story with 8 pages, whimsical illustrations, and a humorous narrative.

### [TC-005] Create Story - Story Type: Culture & Heritage (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Culture & Heritage" story type
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Type: Culture & Heritage

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123" in the login fields.
3. Click "Sign In".
4. Click the "Create" button in the top navigation bar.
5. Select "Create a Story" from the dropdown.
6. Select the "Culture & Heritage" radio option under Story Type.
7. Select a kid profile in the "Create for" carousel.
8. Enter "Traditions of the harvest festival" in the Story Idea box.
9. Select "Bengali" as the story language (from More languages).
10. Click the "Create Story" button at the bottom.
11. Wait for the generation progress bar to complete.
12. Click "Skip" on the intro screen to open the storybook.
13. Verify the final output narrative focuses on cultural traditions and customs.

**Expected Result — Final Output:** A story with 8 pages, cultural-themed illustrations, and a narrative-driven by tradition.

### [TC-006] Create Story - Individual Kid: Minimalist Kid (Positive)
- **Feature:** Create Story
- **Title:** Verify story is personalized for "Minimalist Kid"
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Kid Option: Minimalist Kid

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123" in the login fields.
3. Click "Sign In".
4. Click the "Create" button in the top navigation bar.
5. Select "Create a Story" from the dropdown.
6. Select "Adventure" Story Type.
7. Scroll the "Create for" carousel and select "Minimalist Kid".
8. Enter "A trip to the quiet forest" in the Story Idea box.
9. Select "English (US)" as the story language.
10. Click the "Create Story" button at the bottom.
11. Wait for the generation progress bar to complete.
12. Click "Skip" on the intro screen to open the storybook.
13. Verify the final output uses "Minimalist Kid" name or alias in the narrative.

### [TC-007] Create Story - Hero: ON (Positive)
- **Feature:** Create Story
- **Title:** Verify "Hero ON" functionality (Child as protagonist)
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Hero Toggle: ON

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123" in the login fields.
3. Click "Sign In".
4. Click the "Create" button in the top navigation bar.
5. Select "Create a Story" from the dropdown.
6. Select "Adventure" Story Type.
7. Select a kid profile (e.g., "Diverse Kid").
8. Toggle "Make Diverse Kid the Hero" to **ON**.
9. Enter "Superhero training day" in Story Idea.
10. Click "Create Story".
11. Wait for generation, skip intro.
12. Verify the child "Diverse Kid" is explicitly the main character in the story text.

### [TC-008] Create Story - Hero: OFF (Positive)
- **Feature:** Create Story
- **Title:** Verify "Hero OFF" functionality (Generic lead)
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Hero Toggle: OFF

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123" in the login fields.
3. Click "Sign In".
4. Click the "Create" button in the top navigation bar.
5. Select "Create a Story" from the dropdown.
6. Select "Adventure" Story Type.
7. Select a kid profile (e.g., "Diverse Kid").
8. Ensure "Make Diverse Kid the Hero" is toggled **OFF**.
9. Enter "A brave knight's quest" in Story Idea.
10. Click "Create Story".
11. Wait for generation, skip intro.
12. Verify the story text uses a generic lead (e.g., "The Knight") and not "Diverse Kid".

### [TC-009] Create Story - Add Character: Master Yoda (Positive)
- **Feature:** Create Story
- **Title:** Verify inclusion of specific character "Master Yoda"
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Character Option: Master Yoda

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story via "Create" button.
3. Select "Adventure" Story Type.
4. Select a kid profile.
5. In "Add a Character" carousel, scroll and select "Master Yoda".
6. Enter "A journey to the swamp planet" in the Story Idea box.
7. Ensure Hero toggle is OFF.
8. Select "English (US)".
9. Click "Create Story".
10. Wait for generation, skip intro.
11. Verify "Master Yoda" appears as a secondary character in both narrative and illustrations.

### [TC-010] Create Story - AI Ideas (Positive Interaction)
- **Feature:** Create Story
- **Title:** Verify "AI Ideas" button populates the Story Idea box
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Interaction: AI Ideas Button

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter login credentials and click "Sign In".
3. Navigate to "Create a Story" config screen.
4. Select "Bedtime" Story Type.
5. Click the "✨ AI Ideas" button.
6. Wait for a popup dialog with suggestions to appear.
7. Select the first suggestion from the list.
8. Verify the "Story Idea" textarea is populated with the selected idea.
9. Click "Create Story" at the footer.
10. Wait for generation and verify final output matches the AI suggested theme.

### [TC-011] Create Story - Language: English (Indian)
- **Feature:** Create Story
- **Title:** Verify story generation in English (Indian)
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: English (Indian)

**Steps:**
1. Open URL https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123".
3. Click "Sign In".
4. Navigate to "Create a Story" config screen.
5. Select "Adventure" Story Type.
6. Select any kid profile.
7. Enter "A brave explorer in the Himalayas" in Story Idea.
8. Select "English (Indian)" as language.
9. Click "Create Story" button.
10. Wait for generation, skip intro.
11. Verify story text is in English and audio uses an Indian-accented narrator.

### [TC-012] Create Story - Language: Hindi
- **Feature:** Create Story
- **Title:** Verify story generation in Hindi (Native script)
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Hindi

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Select a kid profile.
5. Enter "Ek chhota hathi jo rasta bhul gaya" in Story Idea.
6. Select "Hindi" as language.
7. Select "Watercolor" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text is in Devanagari script and audio is in Hindi.

### [TC-013] Create Story - Language: Hinglish
- **Feature:** Create Story
- **Title:** Verify story generation in Hinglish (Code-switching)
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Language: Hinglish

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Just for Fun" Story Type.
4. Select a kid profile.
5. Enter "A funny robot's day in the park" in Story Idea.
6. Select "Hinglish" as language.
7. Select "Comic Book" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text and audio use a mix of Hindi and English (Code-switching).

### [TC-014] Create Story - Art Style: Pixar 3D
- **Feature:** Create Story
- **Title:** Verify 3D rendered visual style (Pixar 3D)
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Art Style: Pixar 3D

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select any Story Type (e.g., Adventure).
4. Select a kid profile.
5. Enter "A futuristic city in the clouds" in Story Idea.
6. Select "English (US)" as language.
7. Select "Pixar 3D" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify all illustrations in the storybook have a 3D rendered, cinematic look.

### [TC-015] Create Story - Art Style: Watercolor
- **Feature:** Create Story
- **Title:** Verify watercolor painted visual style
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Art Style: Watercolor

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Select a kid profile.
5. Enter "A soft moonlit lake" in Story Idea.
6. Select "English (US)".
7. Select "Watercolor" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify illustrations have a soft, hand-painted watercolor aesthetic.

### [TC-016] Create Story - Art Style: Anime / Ghibli
- **Feature:** Create Story
- **Title:** Verify Anime/Ghibli visual style
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Art Style: Anime / Ghibli

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Select a kid.
5. Enter "A magical forest spirit encounter" in Story Idea.
6. Select "English (US)".
7. Select "Anime / Ghibli" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify visuals use stylized 2D anime-inspired characters and backgrounds.

### [TC-017] Create Story - Art Style: Classic Storybook
- **Feature:** Create Story
- **Title:** Verify Classic Storybook visual style
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Art Style: Classic Storybook

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Select a kid profile.
5. Enter "A traditional tale of two friends" in Story Idea.
6. Select "English (US)".
7. Select "Classic Storybook" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify visuals have a hand-drawn, traditional storybook feel.

### [TC-018] Create Story - Art Style: Comic Book
- **Feature:** Create Story
- **Title:** Verify Comic Book visual style
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Art Style: Comic Book

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Select a kid.
5. Enter "Superhero battle in space" in Story Idea.
6. Select "English (US)".
7. Select "Comic Book" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify visuals use comic panels, vibrant colors, and dynamic action shots.

### [TC-019] Create Story - Art Style: Paper Cut
- **Feature:** Create Story
- **Title:** Verify Paper Cut visual style
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Art Style: Paper Cut

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Just for Fun" Story Type.
4. Select a kid.
5. Enter "A tactile world of cardboard cutout animals" in Story Idea.
6. Select "English (US)".
7. Select "Paper Cut" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify illustrations have a layered, 3D paper craft appearance.

### [TC-020] Create Story - Voice Clone: ON
- **Feature:** Create Story
- **Title:** Verify story narration with Voice Clone enabled
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Narrator Voice: Voice Clone ON

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select any Story Type.
4. Select a kid.
5. Enter "A personalized message for sleep" in Story Idea.
6. Select "English (US)".
7. Toggle "Use My Voice Clone" to **ON**.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify the final story narration uses the recorded/available user voice clone.

## Phase 4 — Test Cases [TC-021 to TC-040]
*(Required Fields Negative & Boundaries)*

### [TC-021] Create Story - Negative: Story Type missing
- **Feature:** Create Story
- **Title:** Verify validation when Story Type is unselected
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Validation: Story Type (Required)

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123".
3. Click "Sign In".
4. Navigate to "Create a Story" via the "Create" button.
5. Skip "Story Type" selection.
6. Select any kid in the carousel.
7. Enter "Testing missing story type" in the Story Idea box.
8. Select "English (US)" as language.
9. Click "Create Story".
10. Verify an error message "Please select a story type" appears.
11. Verify the "Crafting" screen does not open and generation did NOT start.

### [TC-022] Create Story - Negative: Kid missing
- **Feature:** Create Story
- **Title:** Verify validation when Kid profile is unselected
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Validation: Kid (Required)

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Deselect all kids / Skip kid selection.
5. Enter "Testing missing kid" in the Story Idea box.
6. Select "English (US)".
7. Click "Create Story".
8. Verify an error message "Please select a child" appears.
9. Verify generation did NOT start.

### [TC-023] Create Story - Negative: Language missing
- **Feature:** Create Story
- **Title:** Verify validation when Language is unselected
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Validation: Language (Required)

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Select a kid profile.
5. Enter "Testing missing language" in Story Idea.
6. Click "Create Story" (Language defaults to none if radio is cleared/not interacted).
7. Verify an error message "Please select a language" appears.
8. Verify generation did NOT start.

### [TC-024] Create Story - Negative: Art Style missing
- **Feature:** Create Story
- **Title:** Verify validation when Art Style is unselected
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Validation: Art Style (Required)

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Learning" Story Type.
4. Select a kid profile.
5. Enter "Testing missing art style" in Story Idea.
6. Select "English (US)" language.
7. Skip "Art Style" selection.
8. Click "Create Story".
9. Verify an error message "Please select an art style" appears.
10. Verify generation did NOT start.

### [TC-025] Create Story - Boundary: Story Idea 200 chars (Limit)
- **Feature:** Create Story
- **Title:** Verify Story Idea at exactly 200 character limit
- **Type:** Edge
- **Priority:** Medium
- **Coverage Target:** Boundary: Story Idea Input

**Steps:**
1. Open URL https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Enter email "dev-user@example.com" and password "DevPass!123".
3. Click "Sign In".
4. Click the "Create" button in the top navigation bar.
5. Select "Create a Story".
6. Select any Story Type (e.g., Adventure).
7. Select a kid profile in the carousel.
8. In the "Story Idea" textarea, type exactly 200 characters of text (e.g., "A brave young explorer discovers a hidden city deep within the mountains. The city is made entirely of gold and its people are friendly and welcoming. They share a legendary secret that changes...").
9. Verify the character counter (if present) shows "200/200".
10. Verify the "Create Story" button is **enabled**.
11. Click "Create Story".
12. Wait for generation, skip intro.
13. Verify the final story generates successfully and follows the 200-character idea.

### [TC-026] Create Story - Boundary: Story Idea 201 chars (Over Limit)
- **Feature:** Create Story
- **Title:** Verify Story Idea truncation/error at 201 characters
- **Type:** Edge
- **Priority:** Medium
- **Coverage Target:** Boundary: Story Idea Input

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story via "Create" button.
3. Select any Story Type and kid profile.
4. In "Story Idea", type exactly **201** characters of text.
5. Verify the character counter shows "201/200" or a similar overflow indicator (e.g., counter turns red).
6. Verify the "Create Story" button at the bottom is **disabled**.
7. Click the button and verify generation does not start.
8. Delete one character and verify the button becomes enabled again.

### [TC-027] Create Story - Boundary: Story Idea (Special Characters & Emojis)
- **Feature:** Create Story
- **Title:** Verify story generation with complex characters and 🦄 emojis
- **Type:** Edge
- **Priority:** Medium
- **Coverage Target:** Boundary: Story Idea (Special)

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select any Story Type, kid profile, and language.
4. In "Story Idea", enter: "A 🦄 finds a ✨ star & a dragon! #magic".
5. Verify the text is accepted without error messages.
6. Click "Create Story".
7. Wait for generation to progress to 100%.
8. Click "Skip" to view the storybook.
9. Verify the illustrations and text reflect the emoji/special character themes (e.g., a unicorn and a star appear).
10. Verify the story generation ends without crashing.

### [TC-028] Create Story - Regional Language: Tamil
- **Feature:** Create Story
- **Title:** Verify story generation and audio in Tamil
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Tamil

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story" via the "Create" button.
3. Select "Adventure" Story Type.
4. Select a kid profile.
5. Enter "Pongal celebration in the village" in the Story Idea box.
6. Select "Tamil" from the language dropdown (search if necessary).
7. Select "Classic Storybook" Art Style.
8. Click "Create Story" button.
9. Wait for generation, skip intro.
10. Verify the story text is correctly displayed in Tamil script.
11. Verify the audio narration is in Tamil.

### [TC-029] Create Story - Regional Language: Telugu
- **Feature:** Create Story
- **Title:** Verify story generation and audio in Telugu
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Telugu

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select any Story Type (e.g., Bedtime).
4. Select a kid profile.
5. Enter "A magical forest adventure" in Story Idea.
6. Select "Telugu" from the language options.
7. Select "Watercolor" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text is in Telugu script and narration audio is in Telugu.

### [TC-030] Create Story - Mid-Flow Change: Story Type
- **Feature:** Create Story
- **Title:** Verify final output reflects LAST selected Story Type (Adventure -> Bedtime)
- **Type:** Edge
- **Priority:** High
- **Coverage Target:** Mid-Flow Change: Story Type

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select "Adventure".
4. Select a kid, language, and art style.
5. Enter story idea.
6. Before clicking "Create Story", change Story Type to **Bedtime**.
7. Click "Create Story".
8. Wait for generation, skip intro.
9. Verify the final story is a "Bedtime" story, NOT an "Adventure" story.

### [TC-031] Create Story - Mid-Flow Change: Language
- **Feature:** Create Story
- **Title:** Verify final output reflects LAST selected Language (English -> Hindi)
- **Type:** Edge
- **Priority:** High
- **Coverage Target:** Mid-Flow Change: Language

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story configuration screen.
3. Select "Bedtime" Story Type.
4. Select any kid.
5. Select **English (US)** as the initial language.
6. Enter "A quiet night under the stars" in Story Idea.
7. Select "Watercolor" Art Style.
8. Before clicking "Create Story", change the Language selection to **Hindi**.
9. Click "Create Story".
10. Wait for generation, skip intro.
11. Verify the final story text is in Hindi script and audio is in Hindi (NOT English).

### [TC-032] Create Story - Combination: Culture & Heritage + Tamil + Classic Storybook
- **Feature:** Create Story
- **Title:** Combo Test: Cultural Story in Tamil with Traditional Art
- **Type:** Combo
- **Priority:** High
- **Coverage Target:** Combination Testing

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select "Culture & Heritage".
4. Select any kid.
5. Enter "Pongal festival celebration" in Story Idea.
6. Select "Tamil" as language.
7. Select "Classic Storybook" art style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify: Tamil text/audio, cultural Pongal theme, and hand-drawn art style.

### [TC-033] Create Story - Combination: Bedtime + Telugu + Watercolor + Voice Clone ON
- **Feature:** Create Story
- **Title:** Combo Test: Personalized Bedtime Story in Telugu
- **Type:** Combo
- **Priority:** High
- **Coverage Target:** Combination Testing

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story" configuration screen.
3. Select "Bedtime" Story Type.
4. Select a kid profile from the carousel.
5. In "Add a Character" carousel, select "Sparky the Hero".
6. Enter "A quiet night in the magic garden" in Story Idea.
7. Select "Telugu" as the story language (under More languages).
8. Toggle "Use My Voice Clone" to **ON**.
9. Select "Watercolor" Art Style.
10. Click "Create Story".
11. Wait for generation, skip intro.
12. Verify: Telugu text/audio, personalized voice narration, and watercolor visuals.

### [TC-034] Create Story - Combination: Learning + Spanish + Comic Book + Hero OFF
- **Feature:** Create Story
- **Title:** Combo Test: Educational Spanish Comic without Child Hero
- **Type:** Combo
- **Priority:** High
- **Coverage Target:** Combination Testing

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Learning" Story Type.
4. Select a kid profile but ensure "Hero" toggle is **OFF**.
5. Enter "The life cycle of a butterfly" in Story Idea.
6. Select "Spanish" as the language.
7. Select "Comic Book" as the art style.
8. Click "Create Story" button.
9. Wait for generation to reach 100%.
10. Click "Skip" to view the story.
11. Verify output is educational, in Spanish, using comic style, with a generic protagonist.

---

## Phase 4 — Test Cases [TC-035 to TC-055]
*(Language Expansion, Negatives, Edge, and UI Interactions)*

### [TC-035] Create Story - Language: English (Indian)
- **Feature:** Create Story
- **Title:** Verify final story text AND audio in English (Indian)
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: English (Indian)

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select any Story Type (e.g., Adventure).
4. Select a kid profile.
5. Enter "A cricket match in Mumbai" in Story Idea.
6. Select "English (Indian)" as language.
7. Select "Classic Storybook" art style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text is in English and audio uses an Indian-accented narrator.

### [TC-036] Create Story - Language: Hinglish
- **Feature:** Create Story
- **Title:** Verify final story text AND audio in Hinglish
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Hinglish

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story" configuration screen.
3. Select "Just for Fun" Story Type.
4. Select a kid profile.
5. Enter "A funny robot's day in the park" in Story Idea.
6. Select "Hinglish" as the story language.
7. Select "Comic Book" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text uses a mix of Hindi and English words.
11. Verify audio narration switches between Hindi and English seamlessly.

### [TC-037] Create Story - Language: Spanglish
- **Feature:** Create Story
- **Title:** Verify final story text AND audio in Spanglish
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Spanglish

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Select a kid profile.
5. Enter "A journey through the magical forest" in Story Idea.
6. Select "Spanglish" as the story language.
7. Select "Watercolor" Art Style.
8. Click "Create Story" button.
9. Wait for generation, skip intro.
10. Verify story text and audio narration use a blend of Spanish and English phrases.

### [TC-038] Create Story - Language: Bengali
- **Feature:** Create Story
- **Title:** Verify final story text AND audio in Bengali
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Bengali

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Culture & Heritage" Story Type.
4. Select a kid profile.
5. Enter "Dhaner khet er golpo" in Story Idea.
6. Select "Bengali" as the story language.
7. Select "Classic Storybook" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text is displayed in Bengali script.
11. Verify audio narration is in Bengali.

### [TC-039] Create Story - Language: Marathi
- **Feature:** Create Story
- **Title:** Verify final story text AND audio in Marathi
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Marathi

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Learning" Story Type.
4. Select a kid profile.
5. Enter "Shetkari ani tyacha mitra" in Story Idea.
6. Select "Marathi" as the story language.
7. Select "Paper Cut" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text is in Marathi script and audio is in Marathi.

### [TC-040] Create Story - Language: Kannada
- **Feature:** Create Story
- **Title:** Verify final story text AND audio in Kannada
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Kannada

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Select a kid profile.
5. Enter "Kadina rahasya" in Story Idea.
6. Select "Kannada" as the language.
7. Select "Anime / Ghibli" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text is in Kannada script and audio narration is in Kannada.

### [TC-041] Create Story - Language: Gujarati
- **Feature:** Create Story
- **Title:** Verify final story text AND audio in Gujarati
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Gujarati

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Select a kid profile.
5. Enter "Nana balko ni varta" in Story Idea.
6. Select "Gujarati" as the language.
7. Select "Pixar 3D" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text is in Gujarati script and audio narration is in Gujarati.

### [TC-042] Create Story - Language: Punjabi
- **Feature:** Create Story
- **Title:** Verify final story text AND audio in Punjabi
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Language: Punjabi

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Culture & Heritage" Story Type.
4. Select a kid profile.
5. Enter "Pind di sair" in Story Idea.
6. Select "Punjabi" as the language.
7. Select "Comic Book" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story text is in Gurmukhi script and audio narration is in Punjabi.

### [TC-043] Create Story - Negative: Empty Story Idea
- **Feature:** Create Story
- **Title:** Verify validation when Story Idea is empty
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Validation: Story Idea (Required)

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select Story Type, Kid, Language, and Art Style.
4. Leave the "Story Idea" textarea completely empty.
5. Click "Create Story".
6. Verify an error message "Please enter a story idea" appears.
7. Verify generation does not start.

### [TC-044] Create Story - Negative: Whitespace-only Story Idea
- **Feature:** Create Story
- **Title:** Verify validation when Story Idea contains only whitespace
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Validation: Story Idea (Content)

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story configuration.
3. Select Story Type, Kid, Language, and Art Style.
4. In "Story Idea", enter only spaces or newlines (e.g., "   ").
5. Click "Create Story".
6. Verify an error message "Please enter a valid story idea" appears.
7. Verify generation did NOT start.

### [TC-045] Create Story - Negative: "Surprise Me" Length Constraint
- **Feature:** Create Story
- **Title:** Verify "Create Story" button is disabled if Surprise Me generates > 200 chars
- **Type:** Negative/Edge
- **Priority:** High
- **Coverage Target:** Input Sync: Button State

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select Story Type, Kid, Language, and Art Style.
4. Click "🎲 Surprise Me" repeatedly until a very long prompt (over 200 chars) is generated.
5. Observe the character counter (if present) or the "Create Story" button.
6. Verify the "Create Story" button becomes **disabled** or shows a validation error.
7. Verify the user is blocked from proceeding until the text is shortened.

### [TC-046] Create Story - Negative: Voice Clone toggle with Zero Clones
- **Feature:** Create Story
- **Title:** Verify error/fallback when Voice Clone is toggled ON with no clones available
- **Type:** Negative
- **Priority:** High
- **Coverage Target:** Narrator Voice: Error Handling

**Steps:**
1. Log in to an account with **zero** recorded voice clones.
2. Navigate to "Create a Story".
3. Configure all required fields.
4. Toggle "Use My Voice Clone" to **ON**.
5. Verify an immediate Toast/Error message appears: "No voice clone found. Please record one first."
6. Verify the toggle automatically switches back to OFF or remains disabled.

### [TC-047] Create Story - Edge: Browser Refresh (F5) during Loading
- **Feature:** Create Story
- **Title:** Verify story persistence if browser is refreshed during "Crafting" screen
- **Type:** Edge
- **Priority:** High
- **Coverage Target:** Persistence: Generation State

**Steps:**
1. Open URL and login.
2. Configure a story and click "Create Story".
3. When the "Crafting Your Adventure" (Loading) screen appears (around 20%), press F5 (Refresh).
4. After page reloads, navigate to the Dashboard/Library.
5. Verify the story tile exists with a "Generating..." or "Resuming..." status.
6. Click the tile and verify it continues to the final output once complete.

### [TC-048] Storybook Viewer - Audio: Play / Pause Narration
- **Feature:** Create Story
- **Title:** Verify Play/Pause functionality for story narration
- **Type:** UI/Functional
- **Priority:** High
- **Coverage Target:** Viewer: Audio Controls

**Steps:**
1. Open a generated story.
2. Click the "Play" button in the bottom controls.
3. Verify audio narration begins and page progress dots start moving.
4. Click the "Pause" button.
5. Verify audio stops immediately and progress is paused.

### [TC-049] Storybook Viewer - Audio: Mute / Unmute Volume
- **Feature:** Create Story
- **Title:** Verify Mute/Unmute volume toggle
- **Type:** UI/Functional
- **Priority:** Medium
- **Coverage Target:** Viewer: Volume Toggle

**Precondition:** A generated story is open in the viewer.

**Steps:**
1. Observe the Volume icon (it should be in the 'unmuted' state by default).
2. Click the Volume icon.
3. Verify the icon changes to a 'muted' (slashed) state.
4. Verify audio narration and background music are no longer audible.
5. Click the Volume icon again.
6. Verify the icon returns to the 'unmuted' state and audio resumes.

### [TC-050] Storybook Viewer - Audio: Narration Slider (Mid-point)
- **Feature:** Create Story
- **Title:** Verify Narration volume adjustment via slider
- **Type:** UI/Functional
- **Priority:** Medium
- **Coverage Target:** Viewer: Narration Slider

**Precondition:** A generated story is open in the viewer.

**Steps:**
1. Locate the Narration volume slider in the bottom controls.
2. Click and drag the slider handle to the extreme left (0%).
3. Verify narration becomes silent while music remains audible.
4. Drag the slider to the mid-point (50%).
5. Verify narration volume is at a moderate level.
6. Drag the slider to the extreme right (100%).
7. Verify narration is at full volume.

### [TC-051] Storybook Viewer - Audio: Music Slider (Zero)
- **Feature:** Create Story
- **Title:** Verify background music can be silenced via slider
- **Type:** UI/Functional
- **Priority:** Medium
- **Coverage Target:** Viewer: Music Slider

**Precondition:** A generated story is open in the viewer.

**Steps:**
1. Locate the Background Music slider in the bottom controls.
2. Drag the slider handle to the extreme left (0%).
3. Verify background music is completely silenced.
4. Verify narration audio remains audible at its current level.
5. Drag the slider back to 100% and verify music resumes.

### [TC-052] Storybook Viewer - View: Fullscreen Toggle
- **Feature:** Create Story
- **Title:** Verify Fullscreen entry and exit
- **Type:** UI/Functional
- **Priority:** Medium
- **Coverage Target:** Viewer: Fullscreen Mode

**Precondition:** A generated story is open in the viewer.

**Steps:**
1. Click the "Fullscreen" button (top-right or bottom control bar).
2. Verify the browser window enters fullscreen mode and the story container expands to fill the screen.
3. Verify all storybook controls (Next/Prev, Play/Pause) remain functional in fullscreen.
4. Click the "Exit Fullscreen" button or press 'Esc'.
5. Verify the viewer returns to its original bounded size.

### [TC-053] Storybook Viewer - Navigation: Previous / Next Arrows
- **Feature:** Create Story
- **Title:** Verify page navigation using overlay arrows
- **Type:** UI/Functional
- **Priority:** High
- **Coverage Target:** Viewer: Navigation Arrows

**Precondition:** A generated story is open in the viewer on Page 1.

**Steps:**
1. Observe the "Previous" arrow on the left (should be hidden or disabled on Page 1).
2. Click the "Next" overlay arrow on the right side of the page.
3. Verify the viewer transitions to Page 2.
4. Verify the page indicator dots update to reflect the new page.
5. Click the "Next" arrow repeatedly until Page 8.
6. Verify the "Next" arrow is hidden/disabled on the last page.
7. Click the "Previous" arrow on the left side.
8. Verify it transitions back to Page 7.

### [TC-054] Create Story - Add Character: Sparky the Hero
- **Feature:** Create Story
- **Title:** Verify character "Sparky the Hero" appears in text and visuals
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Character Option: Sparky the Hero

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Select a kid profile.
5. In "Add a Character" carousel, scroll and select "Sparky the Hero".
6. Enter "A daring rescue in the neon city" in the Story Idea box.
7. Select "English (US)" as language.
8. Click "Create Story" button.
9. Wait for generation, skip intro.
10. Verify "Sparky the Hero" is mentioned by name in the story text.
11. Verify the character's unique visual traits appear in the illustrations.

### [TC-055] Create Story - Add Character: Rachel Haag
- **Feature:** Create Story
- **Title:** Verify character "Rachel Haag" appears in text and visuals
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Character Option: Rachel Haag

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Select a kid profile.
5. In "Add a Character" carousel, scroll and select "Rachel Haag".
6. Enter "A peaceful dream about the ocean" in Story Idea.
7. Select "English (US)" as language.
8. Select "Watercolor" Art Style.
9. Click "Create Story".
10. Wait for generation, skip intro.
11. Verify "Rachel Haag" appears as a character in the narrative.
12. Verify the illustrations feature the "Rachel Haag" character design.

### [TC-056] Create Story - Mid-Flow Change: Art Style
- **Feature:** Create Story
- **Title:** Verify final output reflects LAST selected Art Style (Pixar 3D -> Anime/Ghibli)
- **Type:** Edge
- **Priority:** High
- **Coverage Target:** Mid-Flow Change: Art Style

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select any Story Type, Kid, and Language.
4. Select "Pixar 3D" Art Style.
5. Enter a story idea.
6. Before clicking "Create Story", change Art Style to **Anime / Ghibli**.
7. Click "Create Story".
8. Wait for generation, skip intro.
9. Verify the final illustrations use stylized **Anime/Ghibli** 2D art, NOT 3D Pixar style.

### [TC-057] Create Story - Mid-Flow Change: Hero Toggle
- **Feature:** Create Story
- **Title:** Verify final output reflects LAST selected Hero state (ON -> OFF)
- **Type:** Edge
- **Priority:** High
- **Coverage Target:** Mid-Flow Change: Hero Toggle

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select a kid profile.
4. Toggle "Make [Child] the Hero" to **ON**.
5. Configure other required fields.
6. Before clicking "Create Story", toggle Hero to **OFF**.
7. Click "Create Story".
8. Wait for generation, skip intro.
9. Verify the final story text uses a generic lead and does NOT feature the child as the protagonist.

### [TC-058] Create Story - Positive Interaction: Surprise Me
- **Feature:** Create Story
- **Title:** Verify story generation using "Surprise Me" button
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Interaction: Surprise Me

**Steps:**
1. Open URL and login.
2. Navigate to Create a Story.
3. Select all required selectors (Type, Kid, Language, Art Style).
4. Click the "🎲 Surprise Me" button.
5. Verify a random story idea is populated in the textarea.
6. Verify the text length is within the 200-character limit.
7. Click "Create Story".
8. Wait for generation, skip intro.
9. Verify the storybook theme matches the idea generated by "Surprise Me".

### [TC-059] Create Story - Combined Interaction: AI Ideas + Hero ON + Character
- **Feature:** Create Story
- **Title:** Verify AI Ideas suggestions include BOTH child name (Hero) AND character name when Hero is ON and Character is selected
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Hero ON + Character Selected + AI Ideas

**Precondition:** User logged in. Child profile "CH_00252" exists with Hero-eligible setup.

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app
2. Enter credentials and click "Sign In".
3. Click "Create" → "Create a Story".
4. Select any Story Type (e.g., Adventure).
5. In "Create for" carousel, select "CH_00252".
6. Toggle "Make CH_00252 the Hero" to ON.
7. In "Add a Character" carousel, select "Jaunita Gleason".
8. Click "✨ AI Ideas" button.
9. Wait for suggestions popup to appear.
10. Read all suggestions shown in the popup.
11. Verify at least one suggestion contains "CH_00252" (or child's display name) as hero.
12. Verify the same suggestion also references "Jaunita Gleason" as a supporting character.
13. Select that suggestion — confirm Story Idea textarea contains BOTH names.
14. Click "Create Story" and wait for generation.
15. Skip intro and open storybook.
16. Verify final story text has CH_00252 as protagonist AND Jaunita Gleason as a supporting character in the narrative.

**Test Data:** Child="CH_00252", Hero=ON, Character="Jaunita Gleason", Trigger="AI Ideas"
**Expected Result — Current Screen:** AI Ideas popup suggestions reference both CH_00252 (hero role) and Jaunita Gleason (supporting role) in the story seed text.
**Expected Result — Final Output:** Story text uses CH_00252 as protagonist and Jaunita Gleason appears as a named character in the narrative and illustrations.
**Status:** [Pending]
**Notes:** If only child name appears but not character name — partial bug. If neither appears — Hero toggle not propagating to suggestion engine at all.

### [TC-060] Create Story - Combined Interaction: Surprise Me + Hero ON + Character
- **Feature:** Create Story
- **Title:** Verify "Surprise Me" auto-fills BOTH child name AND character name in Story Idea when Hero is ON and Character selected
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Hero ON + Character Selected + Surprise Me

**Precondition:** User logged in. "CH_00252" and "Jaunita Gleason" are available.

**Steps:**
1. Open URL and login.
2. Click "Create" → "Create a Story".
3. Select "Bedtime" Story Type.
4. Select "CH_00252" from Kids carousel.
5. Toggle "Make CH_00252 the Hero" to ON.
6. Select "Jaunita Gleason" from Add a Character.
7. Click "🎲 Surprise Me" button.
8. Observe the Story Idea textarea immediately.
9. Verify textarea contains CH_00252's name as the lead character reference.
10. Verify textarea ALSO contains "Jaunita Gleason" as a character reference in the same seed text.
11. Do NOT edit the text.
12. Select a language and art style.
13. Click "Create Story" and wait for generation.
14. Skip intro, open storybook.
15. Verify CH_00252 is the hero in the final story.
16. Verify Jaunita Gleason appears as a named character in the story text.

**Test Data:** Child="CH_00252", Hero=ON, Character="Jaunita Gleason", Trigger="Surprise Me"
**Expected Result — Current Screen:** Story Idea box auto-fills with a seed that names CH_00252 as hero AND Jaunita Gleason as a supporting character.
**Expected Result — Final Output:** Both names present in final story narrative.
**Status:** [Pending]
**Notes:** If Surprise Me ignores the character selection entirely — that is a bug separate from the Hero toggle bug.

### [TC-061] Create Story - Interaction: AI Ideas + Hero ON (Isolation)
- **Feature:** Create Story
- **Title:** Verify AI Ideas includes child name but NO character name when no character selected
- **Type:** Positive (Isolation)
- **Priority:** Medium
- **Coverage Target:** Hero ON + No Character + AI Ideas

**Steps:**
1. Open URL and login.
2. Click "Create" → "Create a Story".
3. Select "Adventure" Story Type.
4. Select "CH_00252" from Kids carousel.
5. Toggle "Make CH_00252 the Hero" to ON.
6. Ensure NO character is selected in "Add a Character".
7. Click "✨ AI Ideas".
8. Read suggestions in the popup.
9. Verify suggestions contain CH_00252 as hero.
10. Verify suggestions do NOT mention Jaunita Gleason or any character name (since none was selected).
11. Select a suggestion, click "Create Story".
12. Verify final story uses CH_00252 as hero with no named supporting character.

**Test Data:** Child="CH_00252", Hero=ON, Character=None, Trigger="AI Ideas"
**Expected Result — Current Screen:** Suggestion contains child name only — no character name injected.
**Expected Result — Final Output:** Story uses generic supporting cast, not any specific character name.
**Status:** [Pending]
**Notes:** Isolates Hero-only behavior from Hero+Character combined behavior.

### [TC-062] Create Story - Interaction: AI Ideas + Hero OFF + Character (Contrast)
- **Feature:** Create Story
- **Title:** Verify AI Ideas includes character name but NOT child name when Hero is OFF
- **Type:** Positive (Contrast)
- **Priority:** Medium
- **Coverage Target:** Hero OFF + Character Selected + AI Ideas

**Steps:**
1. Open URL and login.
2. Click "Create" → "Create a Story".
3. Select "Adventure" Story Type.
4. Select "CH_00252" from Kids carousel.
5. Ensure "Make CH_00252 the Hero" is OFF.
6. Select "Jaunita Gleason" from Add a Character.
7. Click "✨ AI Ideas".
8. Read all suggestions in the popup.
9. Verify suggestions reference "Jaunita Gleason" as a character in the story seed.
10. Verify suggestions do NOT use "CH_00252" as the protagonist — generic lead instead.
11. Select a suggestion and click "Create Story".
12. Verify final story features Jaunita Gleason as a named character but CH_00252 is NOT the protagonist.

**Test Data:** Child="CH_00252", Hero=OFF, Character="Jaunita Gleason", Trigger="AI Ideas"
**Expected Result — Current Screen:** Suggestions mention Jaunita Gleason, use generic protagonist (not CH_00252).
**Expected Result — Final Output:** Jaunita Gleason in story, CH_00252 not hero.
**Status:** [Pending]
**Notes:** Pair with TC-060 for full matrix.

---

## Phase 5 — Coverage Matrix

| Option (Individual) | Positive | Negative | Edge | Combo | TC IDs |
|---|---|---|---|---|---|
| **Story Type: Bedtime** | ✓ | | ✓ | ✓ | TC-001, TC-030, TC-033 |
| **Story Type: Adventure** | ✓ | | ✓ | | TC-002, TC-030 |
| **Story Type: Learning** | ✓ | | | ✓ | TC-003, TC-034 |
| **Story Type: Just for Fun** | ✓ | | | | TC-004 |
| **Story Type: Culture & Heritage**| ✓ | | | ✓ | TC-005, TC-032 |
| **Required Field: Story Type** | | ✓ | | | TC-021 |
| **Kid: Minimalist Kid** | ✓ | | | | TC-006 |
| **Required Field: Kid** | | ✓ | | | TC-022 |
| **Hero: ON** | ✓ | | ✓ | | TC-007, TC-057, TC-059, TC-060, TC-061 |
| **Hero: OFF** | ✓ | | ✓ | ✓ | TC-008, TC-034, TC-057, TC-062 |
| **Character: Master Yoda** | ✓ | | | | TC-009 |
| **Character: Sparky the Hero** | ✓ | | | ✓ | TC-033, TC-054 |
| **Character: Rachel Haag** | ✓ | | | | TC-055 |
| **Character: Jaunita Gleason** | ✓ | | | | TC-059, TC-060, TC-062 |
| **Language: English (US)** | ✓ | | | | TC-001, TC-010 |
| **Language: English (Indian)** | ✓ | | | | TC-011, TC-035 |
| **Language: Hindi** | ✓ | | ✓ | | TC-012, TC-031 |
| **Language: Hinglish** | ✓ | | | | TC-013, TC-036 |
| **Language: Spanglish** | ✓ | | | | TC-037 |
| **Language: Tamil** | ✓ | | | ✓ | TC-028, TC-032 |
| **Language: Telugu** | ✓ | | | ✓ | TC-029, TC-033 |
| **Language: Spanish** | ✓ | | | ✓ | TC-034 |
| **Language: Bengali** | ✓ | | | | TC-038 |
| **Language: Marathi** | ✓ | | | | TC-039 |
| **Language: Kannada** | ✓ | | | | TC-040 |
| **Language: Gujarati** | ✓ | | | | TC-041 |
| **Language: Punjabi** | ✓ | | | | TC-042 |
| **Required Field: Language** | | ✓ | | | TC-023 |
| **Art Style: Pixar 3D** | ✓ | | ✓ | | TC-014, TC-056 |
| **Art Style: Watercolor** | ✓ | | | ✓ | TC-015, TC-033 |
| **Art Style: Anime/Ghibli** | ✓ | | ✓ | | TC-016, TC-056 |
| **Art Style: Classic Storybook** | ✓ | | | ✓ | TC-017, TC-032 |
| **Art Style: Comic Book** | ✓ | | | ✓ | TC-018, TC-034 |
| **Art Style: Paper Cut** | ✓ | | | | TC-019 |
| **Required Field: Art Style** | | ✓ | | | TC-024 |
| **Voice Clone: ON** | ✓ | | | ✓ | TC-020, TC-033 |
| **Voice Clone: Error State** | | ✓ | | | TC-046 |
| **Story Idea: Empty** | | ✓ | | | TC-043 |
| **Story Idea: Whitespace** | | ✓ | | | TC-044 |
| **Story Idea: 200 Chars** | | | ✓ | | TC-025 |
| **Story Idea: 201 Chars** | | | ✓ | | TC-026 |
| **Story Idea: Surprise Me Limit**| | | ✓ | | TC-045 |
| **Story Idea: Emojis** | | | ✓ | | TC-027 |
| **Persistence: F5 Refresh** | | | ✓ | | TC-047 |
| **Viewer: Audio Controls** | ✓ | | | | TC-048, TC-049, TC-050, TC-051 |
| **Viewer: Fullscreen** | ✓ | | | | TC-052 |
| **Viewer: Navigation** | ✓ | | | | TC-053 |
| **Interaction: Surprise Me** | ✓ | | | | TC-058, TC-060 |
| **Interaction: AI Ideas** | ✓ | | | | TC-010, TC-059, TC-061, TC-062 |





---

## Delta Update — 2026-04-01 — Story Theme (AI selected)

### Discovery Notes

| Element | Description | Values Discovered |
|---|---|---|
| **Story Theme (AI selected)** | A new dynamic section that suggests themes based on the "Story Idea" text. | `Gentle Courage`, `Finding Comfort`, `Peaceful Rest`, `Exploring Safely`, `Cozy Feelings`, `Bedtime Habits`, `Peaceful Calm`, `Family Love`, `Soft & Gentle`, `Goodnight World`, `Friendship Beyond Differences`, `Kindness Changes Hearts`, `True Courage Is Gentle`, `Overcoming First Impressions` |
| **Change Button** | Reveals the full badge group of selectable themes when clicked. | [Active Button] |
| **Auto-Selection** | The system automatically highlights the most relevant theme with a purple border. | [Dynamic Behavior] |

### Impact Analysis

- **⚠ VISUAL_UPDATE_ONLY — [Phase 2: Your Story Idea]**: The "Your Story Idea" section now dynamically expands to show the "Story Theme" chips after input is detected. Existing TCs (TC-010, TC-025, TC-027, TC-058) are still valid but the UI now contains this extra metadata section.
- **Combo Identification**: 
    - Theme + Art Style (e.g., `Soft & Gentle` + `Watercolor`)
    - Theme + Language (e.g., `Friendship Beyond Differences` + `Hindi`)

### New Test Cases [TC-063 to TC-080]

#### [TC-063] Create Story - Story Theme: Gentle Courage (Positive)
- **Feature:** Create Story
- **Title:** Verify status of "Gentle Courage" theme in final story output
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Gentle Courage

**Precondition:** User is logged in to Avlo AI.

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Clear input fields, enter USER_EMAIL and USER_PASSWORD and sign in.
3. Click "Create" button in the top navigation bar.
4. Select "Create a Story" from the dropdown.
5. Select "Bedtime" Story Type.
6. Select any kid profile.
7. Enter "A tiny kitten who is afraid of the dark but decides to explore the living room" in the Story Idea box.
8. Click "Change" in the "Story Theme (AI selected)" section.
9. Select the "Gentle Courage" theme badge.
10. Click "Create Story" at the footer.
11. Wait for generation, skip intro.
12. Verify the final story narrative focuses on the kitten's internal bravery and soft resolution.

**Test Data:** Theme: "Gentle Courage", Idea: "Kitten exploring dark room"
**Expected Result — Current Screen:** "Gentle Courage" badge is highlighted.
**Expected Result — Final Output:** A 2-minute story where the "Gentle Courage" theme is the primary narrative driver.
**Status:** [Pending]

#### [TC-064] Create Story - Story Theme: Finding Comfort (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Finding Comfort" theme
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Finding Comfort

**Steps:**
1. Open URL and login with USER_EMAIL/USER_PASSWORD.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type and a kid profile.
4. Enter "A lost teddy bear waiting for its owner" in Story Idea.
5. In the Theme section, click "Change" and select "Finding Comfort".
6. Select "English (US)".
7. Select "Watercolor" Art Style.
8. Click "Create Story".
9. Wait for generation, skip intro.
10. Verify story visuals and text emphasize warmth, safety, and comfort.

**Expected Result — Final Output:** Story text uses comforting vocabulary and imagery.

#### [TC-065] Create Story - Story Theme: Peaceful Rest (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Peaceful Rest" theme
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Peaceful Rest

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Enter "Snow falling softly on a mountain cabin" in Story Idea.
5. Click "Change" themes and select "Peaceful Rest".
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the story pacing is slow and the ending focuses on sleep and rest.

#### [TC-066] Create Story - Story Theme: Exploring Safely (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Exploring Safely" theme
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Exploring Safely

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Enter "A young duckling's first swim in the pond" in Story Idea.
5. Select "Exploring Safely" from the Theme section.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify story highlights safety rules or parental guidance within the adventure.

#### [TC-067] Create Story - Story Theme: Cozy Feelings (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Cozy Feelings" theme
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Cozy Feelings

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Enter "Drinking hot cocoa by the fireplace" in Story Idea.
5. Select "Cozy Feelings" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the narrative and illustrations use warm colors and "cozy" descriptors.

#### [TC-068] Create Story - Story Theme: Bedtime Habits (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Bedtime Habits" theme
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Story Theme: Bedtime Habits

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Enter "Brushing teeth and putting on pajamas" in Story Idea.
5. Select "Bedtime Habits" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the story incorporates a routine or habit-focused narrative.

#### [TC-069] Create Story - Story Theme: Peaceful Calm (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Peaceful Calm" theme
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Story Theme: Peaceful Calm

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Enter "Clouds drifting across a blue sky" in Story Idea.
5. Select "Peaceful Calm" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the story maintains a serene and tranquil tone.

#### [TC-070] Create Story - Story Theme: Family Love (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Family Love" theme
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Family Love

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select any Story Type.
4. Enter "A hug from grandma" in Story Idea.
5. Select "Family Love" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the narrative emphasizes family bonds and affection.

#### [TC-071] Create Story - Story Theme: Soft & Gentle (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Soft & Gentle" theme
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Story Theme: Soft & Gentle

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Enter "A feather floating in the wind" in Story Idea.
5. Select "Soft & Gentle" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the story uses delicate language and soft visuals.

#### [TC-072] Create Story - Story Theme: Goodnight World (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Goodnight World" theme
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Goodnight World

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Enter "Saying goodnight to all the animals" in Story Idea.
5. Select "Goodnight World" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the story follows a "Goodnight [Object]" pattern throughout.

#### [TC-073] Create Story - Story Theme: Friendship Beyond Differences (Positive)
- **Feature:** Create Story
- **Title:** Verify "Friendship Beyond Differences" theme
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Friendship Beyond Differences

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Enter "A cat and a mouse traveling together" in Story Idea.
5. Select "Friendship Beyond Differences" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the narrative focuses on the bond between the unlikely pair.

#### [TC-074] Create Story - Story Theme: Kindness Changes Hearts (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Kindness Changes Hearts" theme
- **Type:** Positive
- **Priority:** High
- **Coverage Target:** Story Theme: Kindness Changes Hearts

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Enter "Helping a grumpy giant find his lost key" in Story Idea.
5. Select "Kindness Changes Hearts" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the grumpy character shows a change of heart due to kindness.

#### [TC-075] Create Story - Story Theme: True Courage Is Gentle (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "True Courage Is Gentle" theme
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Story Theme: True Courage Is Gentle

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Enter "A knight who resolves a conflict with words instead of a sword" in Story Idea.
5. Select "True Courage Is Gentle" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the protagonist achieves their goal through non-violent bravery.

#### [TC-076] Create Story - Story Theme: Overcoming First Impressions (Positive)
- **Feature:** Create Story
- **Title:** Verify story generation with "Overcoming First Impressions" theme
- **Type:** Positive
- **Priority:** Medium
- **Coverage Target:** Story Theme: Overcoming First Impressions

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Enter "Entering a scary-looking cave that turns out to be full of crystals" in Story Idea.
5. Select "Overcoming First Impressions" from themes.
6. Click "Create Story".
7. Wait for generation, skip intro.
8. Verify the final output narrative subverts the initial "scary" impression.

#### [TC-077] Create Story - Logic: AI Auto-Selection Behavior (Rule D)
- **Feature:** Create Story
- **Title:** Verify AI automatically sets the theme badge based on Story Idea input
- **Type:** Logic
- **Priority:** High
- **Coverage Target:** Auto-Selection Behavior

**Steps:**
1. Open https://v0-avloai-4a94f216.vercel.app?_vercel_share=gJ7yI2whHpvG9xaQkbx7xTWPDJwPSmKd
2. Clear input fields and login.
3. Navigate to "Create a Story".
4. Select "Bedtime" Story Type.
5. Type "A little star who needs to go to sleep" in the Story Idea box.
6. Wait 1-2 seconds for AI analysis.
7. Verify the "Peaceful Rest" or "Goodnight World" badge is automatically highlighted without user interaction.
8. Click the "🎲 Surprise Me" button to change the idea.
9. Verify the theme badge automatically updates to a different relevant theme (e.g., "Exploring Safely").

**Expected Result — Current Screen:** AI selection updates dynamically as text input changes.

#### [TC-078] Create Story - Mid-Flow: Theme Override (Rule E)
- **Feature:** Create Story
- **Title:** Verify final output reflects MANUALLY selected theme over AI suggestion
- **Type:** Edge
- **Priority:** High
- **Coverage Target:** Mid-Flow Selection Override

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Enter "A dragon meeting a unicorn" in Story Idea.
4. Observe that AI auto-selects "Friendship Beyond Differences".
5. Manually click "Change" and select "True Courage Is Gentle".
6. Navigate forward to Art Style and select "Watercolor".
7. Go back to the Theme section.
8. Verify "True Courage Is Gentle" is STILL selected (selection persistent).
9. Click "Create Story".
10. Wait for generation, skip intro.
11. Verify the final story focuses on "True Courage Is Gentle" narrative, NOT the initial AI suggestion.

#### [TC-079] Create Story - Combo: Theme + Art Style
- **Feature:** Create Story
- **Title:** Combo Test: "Soft & Gentle" theme with "Watercolor" art style
- **Type:** Combo
- **Priority:** Medium
- **Coverage Target:** Combination Testing

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Bedtime" Story Type.
4. Enter "A feather resting on a cloud" in Story Idea.
5. Select "Soft & Gentle" theme badge.
6. Select "Watercolor" Art Style.
7. Click "Create Story".
8. Wait for generation, skip intro.
9. Verify the combination of delicate narrative and soft watercolor illustrations works harmoniously.

#### [TC-070] Create Story - Combo: Theme + Language (Cultural)
- **Feature:** Create Story
- **Title:** Combo Test: "Friendship Beyond Differences" theme in "Hindi" language
- **Type:** Combo
- **Priority:** High
- **Coverage Target:** Combination Testing

**Steps:**
1. Open URL and login.
2. Navigate to "Create a Story".
3. Select "Adventure" Story Type.
4. Enter "A rabbit and a lion making peace" in Story Idea.
5. Select "Friendship Beyond Differences" theme badge.
6. Select "Hindi" as the story language.
7. Click "Create Story".
8. Wait for generation, skip intro.
9. Verify story is correctly generated in Hindi script and the theme of friendship is accurately translated.

---

### Phase 5 — Updated Coverage Matrix

| Option (Individual) | Positive | Negative | Edge | Combo | TC IDs |
|---|---|---|---|---|---|
| **Story Type: Bedtime** | ✓ | | ✓ | ✓ | TC-001, TC-030, TC-033, TC-063, TC-064, TC-065, TC-067, TC-069, TC-071, TC-072, TC-079 |
| **Story Type: Adventure** | ✓ | | ✓ | | TC-002, TC-030, TC-066, TC-073, TC-074, TC-075, TC-076 |
| **Story Theme: Gentle Courage** | ✓ | | | | TC-063 |
| **Story Theme: Finding Comfort** | ✓ | | | | TC-064 |
| **Story Theme: Peaceful Rest** | ✓ | | | | TC-065 |
| **Story Theme: Exploring Safely** | ✓ | | | | TC-066 |
| **Story Theme: Cozy Feelings** | ✓ | | | | TC-067 |
| **Story Theme: Bedtime Habits** | ✓ | | | | TC-068 |
| **Story Theme: Peaceful Calm** | ✓ | | | | TC-069 |
| **Story Theme: Family Love** | ✓ | | | | TC-070 |
| **Story Theme: Soft & Gentle** | ✓ | | | ✓ | TC-071, TC-079 |
| **Story Theme: Goodnight World** | ✓ | | | | TC-072 |
| **Story Theme: Friendship Beyond Differences** | ✓ | | | ✓ | TC-073, TC-080 |
| **Story Theme: Kindness Changes Hearts** | ✓ | | | | TC-074 |
| **Story Theme: True Courage Is Gentle** | ✓ | | ✓ | | TC-075, TC-078 |
| **Story Theme: Overcoming First Impressions** | ✓ | | | | TC-076 |
| **Auto-Selection Behavior** | | | ✓ | | TC-077 |
| **Mid-Flow: Theme Override** | | | ✓ | | TC-078 |

---

### Phase 6 — Updated Implementation Notes
- **LAST_TC_ID** : TC-080
- **Total TCs**  : 80
- **Changelog**  : "Added TC-063 to TC-080 for Story Theme (AI selected) on 2026-04-01"
- **STATUS**     : APPROVED
