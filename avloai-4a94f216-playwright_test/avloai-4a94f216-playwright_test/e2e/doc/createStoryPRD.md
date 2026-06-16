This is excellent. We’ve now covered the "Wait" state, the granular audio controls, and the "Post-Success" gamification. Your logic for the feedback buttons is great—it keeps the interaction lightweight but provides the system with valuable data.

Here is your **complete, finalized PRD** in a single Markdown file, incorporating every detail from our discussion and your screenshots.

---

# PRD: Create Story Feature

## 1. Feature Overview
The **Create Story** feature allows authenticated users to generate personalized, AI-driven illustrated storybooks with audio narration. Users can customize the "vibe," characters, language, and specific story ideas to create a unique experience for children.

---

## 2. Access, Routing, & Authentication
| Scenario | Requirement |
| :--- | :--- |
| **Unauthorized Access** | If a user hits `/dashboard/stories/create` without being logged in, redirect to the **Landing Page** and automatically trigger the **Login Popup**. |
| **Navigation Safety** | If a user attempts to leave the page (Back button/Sidebar) with unsaved changes, trigger a UI confirmation: *"You have unsaved changes. Are you sure you want to leave?"* |
| **Session Persistence** | User session remains active even after closing the browser; no mid-form expiration handling required. |

---

## 3. Story Type Selection
* **Default Selection:** **Adventure** is selected by default.
* **Dynamic Heading:** The page title changes based on selection:
    * *Bedtime:* "Create a Bedtime Story" (Title color changes to blank background).
    * *Adventure:* "Create an Adventure Story".
    * *Learning:* "Create a Learning Story".
* **State Management:** If a user types a story idea and then changes the Story Type, the **text must stay in the box** to prevent data loss.

---

## 4. Create For (Child Selection)
* **New Users (0 Children):** Hide the carousel; show only the "Add Child" button.
* **Existing Users:** Show a carousel of child profiles with names and ages.
* **Selection Logic:**
    * **Optional:** Users can create stories without selecting a child.
    * **Single Select:** Only one child can be selected at a time. Highlight with a **purple border** and a checkmark.
    * **Deselection:** Clicking a selected child removes the highlight and **resets the Age Group dropdown** to "Select Age."
* **Redirection:** Clicking "Add Child" redirects to `/dashboard/children/new`.

---

## 5. Make {Child} Hero Toggle
* **Visibility:** Only appears if a child is selected from the "Create For" section.
* **Dynamic Text:** Updates to match the selected child: *"Make [Name] the Hero."*
* **Selection Logic:** If the user switches children while the toggle is **ON**, the toggle stays **ON** but updates the name. If the child is deselected entirely, the toggle hides immediately.
* **AI Logic:** If ON, the AI uses the child’s name in the story. If OFF, the name is excluded.

---

## 6. Add a Character (Optional)
* **Selection:** Single select only. Selecting a new character automatically deselects the previous one.
* **Feedback:** Upon selection, show toast: *“{Character Name}’s voice will be used for dialogue.”*
* **Create New:** "Create New" button redirects to `/dashboard/characters?returnTo=/dashboard/stories/create`.

---

## 7. Age Group & Content Safety
* **Visibility:** Only visible if **no child profile** is selected. If a child is selected, the dropdown disappears.
* **Options:** Dropdown with values "Age 2" to "Age 7+."
* **Reset:** If a user deselects a child, the dropdown reappears and resets to the placeholder "Select Age."
* **Content Safety Note:** A static note at the bottom of the form remains visible at all times, stating that Avlo AI generates age-appropriate content.

---

## 8. Story Idea Generation
* **Input Box:** Text area with a **200-character Hard Block**. 
* **AI Ideas (✨):** Generates 4 ideas. Selecting an idea populates the input box and hides suggestions.
* **Surprise Me (🎲):** Automatically populates the box based on Story Type and Language.
* **AI Truncation:** If AI generates >200 characters, the UI must **trim to exactly 200**.
* **Language Logic:** If Hindi is selected, AI ideas/Surprise Me must be in Hindi. Text **does not** auto-translate if the language is toggled later.

---

## 9. Your Story at a Glance
This section updates live based on user input:
* **Elements:** Story Type, Language, Hero Child (disappears if toggle is OFF).
* **Static Text:** Always displays "~2 min · 8 pages."

---

## 10. Story Language & Narrator Voice
* **Language:** Primary list includes English (US), Hindi, Spanish, Tamil, and Telugu. "Show More" reveals others.
* **Narrator Voice:**
    * **Voice Clone:** Use an **"Add a Voice Clone"** button that redirects to `/dashboard/voices`.
    * **Priority:** If a cloned voice is selected, it disables the standard narrator.

---

## 11. Generation & Library Management
* **Progress Screen:** Shows "Creating your storybook" with a **non-interactive** "While you wait" carousel of other stories to discover.
* **Interruption:** If the generation fails or the user navigates away, the story **stays in the library** with a status: "In Progress" or "Failed."
* **Retry Logic:** Failed stories must provide a **"Retry"** option with a clear error message.
* **Deletion:** Clicking delete triggers a **confirmation popup**. Deletion is **permanent**.

---

## 12. Playback & Finish Screen
* **Playback Controls:** * Includes separate sliders for **Narration** and **Music**.
    * **Mute Logic:** Clicking mute disables music for all current and upcoming slides.
    * **Persistence:** Audio levels reset per story; no cross-session persistence.
* **Finish Screen:**
    * **Gamification:** Displays a weekly goal tracker showing how many stories the user has created this week.
    * **Feedback:** "Did they enjoy it?" prompt. 
        * *Yes* -> Toast: "Glad they loved it!"
        * *Not really* -> Toast: "We'll find better matches."

---

## 13. Sharing & Social Integration
* **Trigger:** "Share" button in the story header opens the **"Share Your Storybook"** modal.
* **Modal Features:** Display public URL, "Copy Link" button, and social icons (Facebook, X, WhatsApp).
* **Social Interaction:** Clicking an icon opens a new tab with the platform's sharing intent.
* **Deleted Stories:** Shared links for deleted stories redirect to: *"This story is no longer available. [Create your own story]"*.

---

## 14. Edge Case & Ambiguity Resolutions

### 1. UI & Surface-Level Logic
* **Whitespace as Input:** The "Create Story" button should remain **disabled** if the input is only whitespace. The validation logic must be `input.trim().length > 0`.
* **Loading Spinners:** Both `Surprise Me (🎲)` and `AI Ideas (✨)` should show a small inline loading spinner (or replace the icon with a spinner) while the Edge Function is fetching data to prevent double-clicks.
* **Accessibility Contrast:** For the "Bedtime" blank background, the text must switch to a high-contrast color (e.g., Deep Navy or Black) to meet WCAG standards.

### 2. Functional & Redirect Logic
* **The Return Path (Crucial):** When a user clicks "Add a Voice Clone" or "Create New Character," the app should append a `returnTo` query parameter (e.g., `/dashboard/voices?returnTo=/stories/create`). Since state isn't saved to the DB until "Create Story" is clicked, if they leave the page, they **will** lose their current prompt unless local storage persistence is implemented. For now, we will stick to a **Hard Warning** (see below).
* **Carousel Duration:** The "While you wait" carousel should **loop indefinitely**. A high-quality loop of 5–10 items is standard UX.

### 3. Validation & Boundaries
* **Retry Quota:** Clicking "Retry" on a failed story **must not** deduct extra credits. It is a resume of the original transaction.
* **Null Voice Selection:** If a user deselects a voice clone and doesn't pick a narrator, the system **must fallback** to the "Default Narrator" (e.g., Storyteller Zephyr) automatically. The UI should show this default as "Selected" by default anyway.
* **Emoji Boundaries:** The character count is based on string length, not byte size. 200 characters is 200 characters, regardless of whether they are letters or emojis.

### 4. State Transitions (The "Human" Element)
* **Unsaved Changes on Redirect:** If a user has typed a prompt and clicks "Add Character" or "Add Voice," the **Unsaved Changes Popup** must trigger.
    * If they click **"Leave,"** they lose the prompt.
    * If they click **"Stay,"** they stay to finish the prompt or copy it before leaving.
* **Hero Toggle Reset:** If a user selects a child -> turns Hero ON -> deselects child -> re-selects child... the toggle should **reset to OFF**. We want a clean state every time a new profile is selected to avoid "Accidental Hero" bugs.

---

