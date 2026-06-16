# Playwright POM Automation Framework - Tricentis Demo Web Shop

This repository contains a test automation framework built with [Playwright](https://playwright.dev/) and TypeScript using the **Page Object Model (POM)** design pattern. It targets the [Tricentis Demo Web Shop](https://demowebshop.tricentis.com/) website.

## Table of Contents
1. [Framework Structure](#framework-structure)
2. [Local Setup & Running Tests](#local-setup--running-tests)
3. [Pushing to Git & GitHub](#pushing-to-git--github)
4. [Setting Up Local Jenkins](#setting-up-local-jenkins)

---

## Framework Structure

```text
testing_project/
├── pages/                   # Page Object Model Classes
│   ├── BasePage.ts          # Common Playwright wrapper methods
│   ├── HomePage.ts          # Locators/Actions for the Home Page
│   ├── LoginPage.ts         # Locators/Actions for the Login Page
│   ├── RegisterPage.ts      # Locators/Actions for the Registration Page
│   ├── ProductPage.ts       # Locators/Actions for the Product Details Page
│   └── CartPage.ts          # Locators/Actions for the Shopping Cart Page
├── tests/                   # Test Suite
│   ├── auth.spec.ts         # Registration & Login tests (with dynamic email addresses)
│   └── cart.spec.ts         # Search, Product Addition & Cart validation tests
├── .gitignore               # Files excluded from git tracking
├── Jenkinsfile              # Declarative Jenkins CI/CD pipeline (Windows-ready)
├── package.json             # NPM dependencies & running scripts
├── playwright.config.ts     # Playwright global settings & browser configurations
└── README.md                # Project documentation and setup guide
```

---

## Local Setup & Running Tests

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18 or later is recommended).

### 1. Install Dependencies
Navigate to the project directory in your terminal and run:
```bash
npm install
```

### 2. Install Playwright Browser Binaries
Install the browsers required by Playwright (Chromium, Firefox, and WebKit):
```bash
npx playwright install
```

### 3. Run Tests
- **Headless Mode** (default):
  ```bash
  npm test
  ```
- **Headed Mode** (visible browsers):
  ```bash
  npm run test:headed
  ```
- **UI Mode** (interactive test runner):
  ```bash
  npm run test:ui
  ```

### 4. View Test Report
After running the tests, view the HTML report by running:
```bash
npm run show-report
```

---

## Pushing to Git & GitHub

Follow these steps to upload this project to your GitHub account:

1. **Create a GitHub Repository**:
   - Go to [GitHub](https://github.com/) and create a new repository (do not check the boxes to initialize with README, .gitignore, or license as we have already provided these).
   - Copy your repository's URL (e.g., `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git`).

2. **Initialize Local Git and Push**:
   Open a terminal in the project directory (`d:\Appening\testing_project`) and execute:
   ```bash
   git init
   git add .
   git commit -m "feat: setup Playwright POM test framework and Jenkins integration"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
   git push -u origin main
   ```

---

## Setting Up Local Jenkins

To run these tests in a local Jenkins environment, configure the following:

### 1. Prerequisite Plugins
Ensure the following plugins are installed in Jenkins:
- **Git plugin** (usually installed by default)
- **Pipeline** (usually installed by default)
- **NodeJS plugin** (highly recommended for managing Node versions on Jenkins agents)

### 2. Configure NodeJS Tool in Jenkins
1. Go to **Dashboard** -> **Manage Jenkins** -> **Tools** (or **Global Tool Configuration**).
2. Scroll down to **NodeJS**.
3. Click **Add NodeJS**.
4. Set Name to `NodeJS` (exactly matching the name used in your Jenkins configuration or path).
5. Select **Install automatically** and choose a version (e.g., NodeJS 20.x or later).
6. Click **Save**.

### 3. Create a Jenkins Pipeline Job
1. Go to **Dashboard** -> **New Item**.
2. Enter item name, e.g., `DemoWebShop-Playwright-Tests`.
3. Select **Pipeline** and click **OK**.
4. In the job configuration page, scroll down to the **Pipeline** section:
   - **Definition**: Select **Pipeline script from SCM**.
   - **SCM**: Select **Git**.
   - **Repository URL**: Paste your GitHub repository URL.
   - **Credentials**: Add credentials if your repository is private.
   - **Branch Specifier**: Change `*/master` to `*/main` (or matching your default branch).
   - **Script Path**: Verify it is set to `Jenkinsfile`.
5. Click **Save**.

### 4. Run the Pipeline
Click **Build Now** in the Jenkins sidebar. Jenkins will pull the code, install dependencies, download browsers, execute the tests, and archive the HTML reports and artifacts automatically!
